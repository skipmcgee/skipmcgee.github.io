source "https://rubygems.org"

gem "jekyll", "~> 4.4"

# Liquid 4 needs this, and Ruby 3.4 no longer includes it by default
gem "bigdecimal"

group :jekyll_plugins do
  gem "jekyll-feed"
  gem "jekyll-seo-tag"
  gem "jekyll-sitemap"
end

# Windows and JRuby don't include time zone data
platforms :windows, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end
