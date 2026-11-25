# frozen_string_literal: true

# Render small local copies while retaining the original images in the repository.
# This filter is used only by the custom portfolio layout, never the slide exports.
module PortfolioMedia
  def portfolio_media(html)
    site = @context.registers[:site]
    # Keep an original-resolution target even when rendering a small WebP.
    originals = site.static_files.each_with_object({}) do |file, paths|
      next unless file.relative_path.match?(%r{\A/assets/images/[^/]+\z})
      paths[File.basename(file.relative_path, '.*')] = file.relative_path
    end
    html = html.gsub(/<img\b[^>]*>/) do |tag|
      source = tag[/\bsrc="([^"]+)"/, 1].to_s.delete_prefix(site.baseurl.to_s)
      if source.start_with?('/assets/images/') && !tag.include?('data-full-src=')
        original = if !source.start_with?('/assets/images/previews/') &&
                      File.file?(File.join(site.source, source.delete_prefix('/')))
                     source
                   else
                     originals[File.basename(source, '.*')]
                   end
        tag = tag.sub('<img', %(<img data-full-src="#{site.baseurl}#{original}")) if original
      end
      tag
    end
    html = html.gsub(/(?<![\w-])src="\/assets\/images\/([^"\/]+)"/) do
      filename = Regexp.last_match(1)
      preview = File.basename(filename, '.*') + '.webp'
      if File.file?(File.join(site.source, 'assets/images/previews', preview))
        %(src="/assets/images/previews/#{preview}")
      else
        Regexp.last_match(0)
      end
    end
    html = html.gsub(/<img\b[^>]*>/) do |tag|
      tag = tag.sub('<img', '<img loading="lazy"') unless tag.include?('loading=') || tag.include?('fetchpriority=')
      tag
    end
    prefix = site.baseurl.to_s
    unless prefix.empty?
      html = html.gsub(/(?<![\w-])((?:src|href)=")\/(assets\/images|posts)\//, '\\1' + prefix + '/\\2/')
    end
    html
  end
end

Liquid::Template.register_filter(PortfolioMedia)
