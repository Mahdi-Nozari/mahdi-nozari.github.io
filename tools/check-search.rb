# frozen_string_literal: true

require 'json'
require 'nokogiri'
require 'uri'
require 'yaml'

search_root = File.expand_path('..', __dir__)
search_output = File.expand_path(ARGV.fetch(0, '_site'))
search_config = YAML.safe_load(File.read(File.join(search_root, '_config.yml')))
search_base = search_config.fetch('url') + search_config.fetch('baseurl', '')
search_errors = []
search_map = Nokogiri::XML(File.read(File.join(search_output, 'sitemap.xml'))) { |config| config.strict }
search_urls = search_map.xpath('//*[local-name()="loc"]').map(&:text)
search_errors << 'Sitemap contains duplicate URLs' unless search_urls.uniq == search_urls
search_errors << 'Homepage missing from sitemap' unless search_urls.include?(search_base + '/')
required_paths = %w[/ /about/ /Biography/ /Contact-Info/ /My-Projects/ /Publications/ /Teams/]
required_paths += Dir[File.join(search_output, 'posts/*/index.html')].map do |file|
  '/posts/' + File.basename(File.dirname(file)) + '/'
end
missing_paths = required_paths.reject { |path| search_urls.include?(search_base + path) }
search_errors << "Portfolio pages missing from sitemap: #{missing_paths.join(', ')}" unless missing_paths.empty?
search_titles = []
search_descriptions = []
search_urls.each do |url|
  unless url.start_with?(search_base + '/')
    search_errors << "Foreign sitemap URL: #{url}"
    next
  end
  path = url.delete_prefix(search_base)
  unless path == '/' || path == '/about/' || path.start_with?('/posts/') || %w[/Biography/ /Contact-Info/ /My-Projects/ /Publications/ /Teams/].include?(path)
    search_errors << "Auxiliary URL in sitemap: #{path}"
  end
  html = File.read(File.join(search_output, path.delete_prefix('/'), 'index.html'))
  doc = Nokogiri::HTML(html)
  title = doc.at_css('title')&.text.to_s
  description = doc.at_css('meta[name="description"]')&.[]('content').to_s
  search_titles << title
  search_descriptions << description
  search_errors << "Missing search title: #{path}" if title.strip.empty?
  search_errors << "Missing or excessive description: #{path}" unless (40..300).cover?(description.length)
  canonicals = doc.css('link[rel="canonical"]').map { |node| node['href'] }
  search_errors << "Incorrect canonical: #{path}" unless canonicals == [url]
  search_errors << "Indexable page marked noindex: #{path}" if doc.css('meta[name="robots"]').any? { |node| node['content'].to_s.include?('noindex') }
  scripts = doc.css('script[type="application/ld+json"]')
  search_errors << "Expected one structured data graph: #{path}" unless scripts.length == 1
  graph = JSON.parse(scripts.first.text).fetch('@graph')
  person = graph.find { |node| node['@type'] == 'Person' }
  search_errors << "Missing person identity: #{path}" unless person && person['name'] == 'Mahdi Nozari' && person['sameAs'].include?(search_config.fetch('scholar_url'))
  if path == '/about/'
    profile = graph.find { |node| node['@type'] == 'ProfilePage' }
    search_errors << 'About page missing profile relationship' unless profile && profile.dig('mainEntity', '@id') == person['@id']
  end
  if path.start_with?('/posts/')
    article = graph.find { |node| node['@type'] == 'Article' }
    crumbs = graph.find { |node| node['@type'] == 'BreadcrumbList' }
    search_errors << "Missing article author: #{path}" unless article && article.dig('author', '@id') == person['@id']
    search_errors << "Incorrect project breadcrumbs: #{path}" unless crumbs && crumbs['itemListElement'].map { |node| node['item'] } == [search_base + '/', search_base + '/My-Projects/', url]
  end
  token = search_config.dig('webmaster_verifications', 'google')
  search_errors << "Verification tag missing or duplicated: #{path}" if token && doc.css('head meta[name="google-site-verification"]').map { |node| node['content'] } != [token]
end
search_errors << 'Duplicate portfolio search titles' unless search_titles.uniq == search_titles
search_errors << 'Duplicate portfolio descriptions' unless search_descriptions.uniq == search_descriptions
search_404 = Nokogiri::HTML(File.read(File.join(search_output, '404.html')))
search_errors << '404 page should be noindex' unless search_404.at_css('meta[name="robots"]')&.[]('content').to_s.include?('noindex')
abort search_errors.join("\n") unless search_errors.empty?
puts "Search: #{search_urls.length} canonical portfolio pages; metadata, structured data, sitemap and verification checks passed."
