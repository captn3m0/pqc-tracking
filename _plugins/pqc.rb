require "date"
require "jekyll-timeago"
# Routes content/ pages, builds the navigation tree and embeds proofs.
require "cgi"

module Pqc
  SECTIONS = %w[vendors algorithms protocols software platforms news proofs contributing].freeze
  KEY_ROW = { "tls-server" => "Post-quantum key agreement (KEMs) offered", "ssh-server" => "Post-quantum key exchange offered", "tls-client" => "Post-quantum key share sent" }.freeze

  def self.h(text)
    CGI.escapeHTML(text.to_s)
  end

  def self.proof(id, proofs)
    recipe = "https://github.com/captn3m0/pqc-data/blob/main/recipes/#{CGI.escape(id)}.yml"
    entry = proofs[id]
    unless entry
      return %(<aside class="proof pending"><p><strong>Proof <code>#{h(id)}</code></strong> has not run yet. <a href="#{recipe}">Recipe</a></p></aside>)
    end
    failed = entry["status"] != "ok"
    report = entry["report"].to_s.match?(%r{\Aproofs/reports/[a-z0-9.-]+\z}) ? %(<a href="https://github.com/captn3m0/pqc-data/blob/main/#{entry["report"]}">Full report</a> · ) : ""
    rows = (entry["summary"] || []).map do |k, v|
      mark = k.to_s.start_with?("Post-quantum") ? (v.to_s.match?(/\A(none|no )/i) ? "{red}" : "{green}") : "{plain}"
      "<tr><th>#{h(k)}</th><td>#{mark}#{h(v)}</td></tr>"
    end.join
    <<~HTML
      <aside class="proof#{failed ? " failed" : ""}">
      <p class="proof-title"><strong>#{h(entry["title"] || id)}</strong> <span class="proof-tag">#{failed ? "could not check" : "observed"}</span></p>
      <p class="proof-cmd"><code>#{h(entry["command"])}</code></p>
      #{rows.empty? ? "" : "<table>#{rows}</table>"}
      <details><summary>Report excerpt</summary><pre>#{h(entry["raw"])}</pre></details>
      <p class="proof-meta">#{entry["tool"] ? "Tool: #{h(entry["tool"])}. " : ""}Checked #{h(entry["checked"].to_s[0, 10])}. Result last changed #{h(entry["changed"].to_s[0, 10])}. #{report}<a href="#{recipe}">Recipe</a></p>
      </aside>
    HTML
  end

  def self.proof_table(kind, proofs)
    rows = proofs.values.select { |e| e["kind"] == kind && e["status"] == "ok" }.sort_by { |e| e["title"].to_s.downcase }
    return "<p>No proofs of this kind have run yet.</p>" if rows.empty?
    body = rows.map do |e|
      found = (e["summary"] || []).find { |k, _| k == KEY_ROW[kind] }
      report = e["report"].to_s.match?(%r{\Aproofs/reports/[a-z0-9.-]+\z}) ? %(<a href="https://github.com/captn3m0/pqc-data/blob/main/#{e["report"]}">report</a>) : ""
      value = found ? found[1].to_s : ""
      mark = value.empty? ? "{grey}" : (value.match?(/\A(none|no )/i) ? "{red}" : "{green}")
      "<tr><td>#{h(e["title"])}</td><td>#{mark}#{h(value)}</td><td>#{h(e["checked"].to_s[0, 10])}</td><td>#{report}</td></tr>"
    end.join
    %(<div class="table-wrapper"><table><thead><tr><th>Proof</th><th>#{h(KEY_ROW[kind])}</th><th>Checked</th><th></th></tr></thead><tbody>#{body}</tbody></table></div>)
  end

  class << self
    attr_accessor :widget
  end

  def self.edits(source)
    dates = {}
    day = nil
    IO.popen(["git", "-C", source, "log", "--format=@%cs", "--name-only", "--", "content", "_data/news.yml"], err: File::NULL) do |io|
      io.each_line do |line|
        line = line.strip
        if line.start_with?("@") then day = line[1..]
        elsif !line.empty? then dates[line] ||= day
        end
      end
    end
    dates
  rescue SystemCallError
    {}
  end

  FLAT = %w[software platforms protocols algorithms].freeze

  def self.shorts(pages)
    rank = %w[software protocols algorithms platforms]
    taken = pages.map { |pg| pg.data["pqc_rel"].split("/").first }.uniq
    taken += pages.select { |pg| FLAT.include?(File.dirname(pg.data["pqc_rel"])) }.map { |pg| File.basename(pg.data["pqc_rel"]) }
    short = {}
    pages.sort_by { |pg| [rank.index(pg.data["pqc_rel"].split("/").first) || 99, pg.data["pqc_rel"]] }.each do |pg|
      rel = pg.data["pqc_rel"]
      name = File.basename(rel)
      next if name == "index" || !rel.include?("/") || taken.include?(name) || rel.start_with?("contributing/") || FLAT.include?(File.dirname(rel))
      short[name] ||= "/#{rel}/"
    end
    short
  end

  def self.redirects(site, short, pages)
    fixed = File.read(site.in_source_dir("_redirects.in"), encoding: "UTF-8")
    real = pages.map { |pg| pg.data["permalink"] }
    alias_rules = pages.flat_map do |pg|
      pg.data["alternate_urls"].to_s.split(",").map(&:strip).reject(&:empty?).map do |from|
        raise "#{pg.path}: alternate_urls entry #{from} must look like /name" unless from.match?(%r{\A/[a-z0-9._-]+\z})
        raise "#{pg.path}: alternate_urls entry #{from} is a real page" if real.include?("#{from}/")
        [from, pg.data["permalink"]]
      end
    end
    dupes = alias_rules.map(&:first).tally.select { |_, count| count > 1 }.keys
    raise "alternate_urls used by more than one page: #{dupes.join(", ")}" unless dupes.empty?
    fixed + alias_rules.sort.map { |from, to| "#{from} #{to} 301\n" }.join + short.reject { |name, _| alias_rules.any? { |from, _| from == "/#{name}" } }.sort.map { |name, to| "/#{name} #{to} 301\n" }.join
  end

  def self.icon(source, slug, cls)
    return "" unless slug.to_s.match?(/\A[a-z0-9_]+\z/)
    @icons ||= {}
    path = [File.join(source, "_icons/#{slug}.svg"), File.join(source, "node_modules/simple-icons/icons/#{slug}.svg")].find { |f| File.exist?(f) }.to_s
    @icons[slug] = File.exist?(path) ? File.read(path)[/<path[^>]*>/] : nil unless @icons.key?(slug)
    raise "icon: #{slug} is not a simple-icons slug" unless @icons[slug]
    %(<svg class="#{cls}" viewBox="0 0 24 24" aria-hidden="true">#{@icons[slug]}</svg>)
  end

  def self.news_items(site)
    (site.data["news"] || []).sort_by { |n| n["date"].to_s }.reverse
  end

  def self.news(items, limit, site)
    icons = site.pages.to_h { |pg| [pg.data["permalink"], pg.data["icon"]] }
    rows = (limit ? items.first(limit) : items).map do |n|
      slug = n["icon"] || icons[n["page"]]
      mark = slug ? icon(site.source, slug, "pqc-news-icon") : %(<span class="pqc-news-icon"></span>)
      page = n["page"].to_s.start_with?("/") ? %( · <a href="#{h(n["page"])}">on this site</a>) : ""
      %(<li>#{mark}#{h(n["date"])}: <a href="#{h(n["url"])}" rel="noopener">#{h(n["title"])}</a> <span class="pqc-news-source">#{h(n["source"])}</span>#{page}</li>)
    end
    %(<ul class="pqc-news">#{rows.join}</ul>)
  end

  def self.feed(site)
    items = news_items(site).first(50).map do |n|
      date = Date.iso8601(n["date"].to_s).strftime("%a, %d %b %Y 00:00:00 +0000")
      "<item><title>#{h(n["title"])}</title><link>#{h(n["url"])}</link><guid isPermaLink=\"true\">#{h(n["url"])}</guid><pubDate>#{date}</pubDate><author>#{h(n["source"])}</author><description>#{h(n["source"])}</description></item>"
    end
    url = site.config["url"]
    %(<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>pqc.directory news</title><link>#{url}/news/</link><description>Post-quantum cryptography announcements, linked to the first-party source.</description><atom:link href="#{url}/news/feed.xml" rel="self" type="application/rss+xml"/>#{items.join}</channel></rss>\n)
  end

  def self.embed_proofs(text, proofs, news = [], site = nil)
    out = []
    fence = nil
    ids = nil
    text.each_line do |line|
      marker = line[/\A(`{3,})/, 1]
      if ids == :skip
        ids = nil if line.strip == "```"
      elsif ids
        if line.strip == "```"
          out << "\n" + ids.map { |id| proof(id, proofs) }.join("\n") + "\n"
          ids = nil
        elsif !line.strip.empty?
          ids << line.strip
        end
      elsif fence
        out << line
        fence = nil if marker && marker.length >= fence && line.strip == marker
      elsif marker && line.strip == "```proof"
        ids = []
      elsif line.strip == "```subscribe"
        out << %(\n<div id="subscribe" class="pqc-subscribe"><script src="https://sendrss.com/api/v1/widget.js" data-widget="#{h(Pqc.widget)}" async></script></div>\n)
        ids = :skip
      elsif line.strip.match?(/\A```news( \d+)?\z/)
        out << "\n" + Pqc.news(news, line.strip[/\d+/]&.to_i, site) + "\n"
        ids = :skip
      elsif line.strip.match?(/\A```proof-table (tls-server|ssh-server|tls-client)\z/)
        out << "\n" + proof_table(line.strip.split.last, proofs) + "\n"
        ids = :skip
      else
        fence = marker.length if marker
        out << line
      end
    end
    out.join
  end

  def self.facts(page)
    data = page.data
    parts = []
    parts << "Vendor: #{h(data["vendor"])}" if data["vendor"]
    site = data["website"].to_s
    parts << %(<a href="#{h(site)}" rel="nofollow">#{h(site)}</a>) if site.start_with?("https://")
    parts << "<code>#{h(data["purl"])}</code>" if data["purl"]
    parts << "Last edited #{h(data["edited"])}" if data["edited"]
    parts << %(<a href="https://github.com/#{page.site.config["repo"]}/commits/main/#{data["pqc_path"]}">History</a>)
    %(#{icon(page.site.source, data["icon"], "pqc-icon")}<p class="pqc-facts">#{parts.join(" · ")}</p>\n\n)
  end

  def self.autolink(html)
    skip = 0
    html.split(/(<[^>]+>)/).map do |part|
      if part.start_with?("<")
        skip += 1 if part.match?(/\A<(a|code|pre)[\s>]/i)
        skip -= 1 if part.match?(%r{\A</(a|code|pre)>}i) && skip.positive?
        part
      elsif skip.zero?
        part.gsub(%r{https?://[^\s<>"]+}) do |url|
          tail = url[/[.,;:!?)\]]+\z/].to_s
          link = url[0, url.length - tail.length]
          %(<a href="#{link}" rel="nofollow">#{link}</a>#{tail})
        end
      else
        part
      end
    end.join
  end

  STATES = {
    "unknown" => /\A(unknown|not (stated|documented|listed|checked|confirmed|verified|published|mapped)|nothing published|none documented|no value listed|could not check|no .*documented\z)/,
    "progress" => /\A(in progress|planned|draft|(public )?preview|experimental|beta|(individual )?(internet-)?draft)\b/,
    "unplanned" => /\A(classical|declined|requested|unplanned|not supported|(no|none)(?! ?\w))/,
    "done" => /\A(yes|available|default|deployed|hybrid|pure|supported|can be disabled|removed)\b/,
  }.freeze

  MARKS = { "green" => "done", "orange" => "progress", "red" => "unplanned", "grey" => "unknown" }.freeze

  def self.colour(html)
    html.gsub(%r{<td((?:\s[^>]*)?)>(.*?)</td>}m) do
      attrs, inner = $1, $2
      text = inner.gsub(%r{<sup.*?</sup>}m, "").gsub(/<[^>]+>/, "").strip.downcase
      state = text.include?("symmetric") ? nil : STATES.find { |_, re| text.match?(re) }&.first
      if (mark = inner.match(/\A\s*\{(green|orange|red|grey|plain)\}\s*/))
        inner = mark.post_match
        state = MARKS[mark[1]]
      end
      state ? %(<td#{attrs} class="st-#{state}">#{inner}</td>) : %(<td#{attrs}>#{inner}</td>)
    end
  end

  def self.ordinal(date)
    day = date.day
    suffix = (11..13).cover?(day % 100) ? "th" : { 1 => "st", 2 => "nd", 3 => "rd" }.fetch(day % 10, "th")
    "#{day}#{suffix} #{date.strftime('%B %Y')}"
  end

  def self.dates(html, today = Date.today)
    skip = 0
    html.split(/(<[^>]+>)/).map do |part|
      if part.start_with?("<")
        skip += 1 if part.match?(/\A<(a|code|pre)[\s>]/)
        skip -= 1 if part.match?(%r{\A</(a|code|pre)>})
        next part
      end
      next part if skip.positive?
      part.gsub(/(\b(on|since|from|until|by|before|after|of|to|through) )?(?<![\w\/-])(\d{4}-\d{2}-\d{2})(?![\w-])/i) do
        lead, word, iso = $1, $2.to_s.downcase, $3
        next "#{lead}#{iso}" unless Date.valid_date?(*iso.split("-").map(&:to_i))
        date = Date.iso8601(iso)
        ago = Jekyll::Timeago::Core.timeago(date, today, depth: 2, threshold: 0.1)
        if word == "on"
          %(<time datetime="#{iso}" title="#{ordinal(date)}">#{ago}</time>)
        elsif word.empty?
          %(<time datetime="#{iso}" title="#{ordinal(date)}">#{ago}</time>)
        else
          %(#{lead}<time datetime="#{iso}" title="#{ago}">#{ordinal(date)}</time>)
        end
      end
    end.join
  end

  def self.collapse(html)
    notes = html[%r{<div class="footnotes".*</div>\s*\z}m].to_s
    html = html[0, html.length - notes.length] unless notes.empty?
    parts = html.split(/(?=<h2[ >])/)
    unless parts.any? { |part| part.match?(%r{\A<h2[^>]*>\s*Summary\s*</h2>}) }
      return html + notes
    end
    placed = false
    out = parts.map do |part|
      heading = part.match(%r{\A<h2[^>]*>(.*?)</h2>}m)
      next part if heading.nil? || heading[1].strip == "Summary"
      extra = ""
      if heading[1].strip == "References"
        extra = notes
        placed = true
      end
      %(<details class="pqc-section"><summary>#{heading[0]}</summary>#{part[heading[0].length..]}#{extra}</details>\n)
    end.join
    placed || notes.empty? ? out : out + %(<details class="pqc-section"><summary><h2 id="references">References</h2></summary>#{notes}</details>\n)
  end

  class Generator < Jekyll::Generator
    priority :highest

    def generate(site)
      site.config["turnstile_key"] = ENV["TURNSTILE_SITE_KEY"].to_s
      Pqc.widget = site.config["sendrss_widget"].to_s
      edits = Pqc.edits(site.source)
      feed = Jekyll::PageWithoutAFile.new(site, site.source, "news", "feed.xml")
      feed.content = Pqc.feed(site)
      feed.data.merge!("layout" => nil, "render_with_liquid" => false, "sitemap" => false)
      site.pages << feed
      pages = site.pages.select { |p| p.path.start_with?("content/") && p.path.end_with?(".md") }
      titles = {}
      pages.each do |page|
        rel = page.path.sub(%r{\Acontent/}, "").sub(/\.md\z/, "")
        page.data["pqc_rel"] = rel
        titles[File.dirname(rel)] = page.data["title"] if File.basename(rel) == "index"
      end
      marks = pages.select { |pg| File.basename(pg.data["pqc_rel"]) == "index" }.to_h { |pg| [File.dirname(pg.data["pqc_rel"]), pg.data["icon"]] }
      pages.each { |pg| pg.data["icon"] ||= marks[File.dirname(pg.data["pqc_rel"])] }
      vendors = titles.keys.reject { |dir| dir == "." || dir.include?("/") || SECTIONS.include?(dir) }
      vendors += pages.map { |pg| pg.data["pqc_rel"] }.reject { |rel| File.basename(rel) == "index" || titles[File.dirname(rel)] }
      names = pages.to_h { |pg| [pg.data["pqc_rel"], pg.data["title"]] }
      vendors = vendors.sort_by { |key| (titles[key] || names[key]).to_s.downcase }

      rules = Jekyll::PageWithoutAFile.new(site, site.source, "", "_redirects")
      short = Pqc.shorts(pages)
      links = short.invert
      rules.data.merge!("layout" => nil, "render_with_liquid" => false, "sitemap" => false)
      site.pages << rules

      pages.each do |page|
        rel = page.data["pqc_rel"]
        index = File.basename(rel) == "index"
        dir = File.dirname(rel)
        page.data["permalink"] = index ? (dir == "." ? "/" : "/#{dir}/") : (FLAT.include?(dir) ? "/#{File.basename(rel)}/" : "/#{rel}/")
        page.data["pqc_path"] = page.path
        page.data["pqc_short"] = "/#{links[page.data["permalink"]]}" if links[page.data["permalink"]]
        page.data["pqc_path"] = "_data/news.yml" if rel == "news/index"
        page.data["pqc_source"] = File.read(site.in_source_dir(page.data["pqc_path"]), encoding: "UTF-8")
        parent = index ? File.dirname(dir) : dir
        if index && dir == "."
          page.data["nav_order"] = 0
        elsif parent == "."
          page.data["nav_order"] = SECTIONS.include?(dir) ? 900 + SECTIONS.index(dir) : 100 + (vendors.index(dir) || 99)
          page.data["parent"] = titles["vendors"] unless SECTIONS.include?(dir)
        elsif titles[parent]
          page.data["parent"] = titles[parent]
          grand = File.dirname(parent)
          page.data["grand_parent"] = titles[grand] if grand != "." && titles[grand]
          page.data["grand_parent"] = titles["vendors"] if grand == "." && !SECTIONS.include?(parent)
        else
          page.data["nav_order"] = 100 + (vendors.index(rel) || 99)
          page.data["parent"] = titles["vendors"]
        end
        page.data["has_children"] = true if index && dir != "." && pages.any? { |other| other != page && other.data["pqc_rel"].start_with?("#{dir}/") }
        page.data["edited"] = edits[page.data["pqc_path"]]
        page.data["last_modified_at"] = page.data["edited"] if page.data["edited"]
        page.data["pqc_ld"] = Pqc.json_ld(site, page, titles) unless page.data["permalink"] == "/"
      end
      rules.content = Pqc.redirects(site, short, pages)
      sitemap = Jekyll::PageWithoutAFile.new(site, site.source, "", "sitemap.xml")
      sitemap.content = Pqc.sitemap(site, pages)
      sitemap.data.merge!("layout" => nil, "render_with_liquid" => false, "sitemap" => false)
      site.pages << sitemap
    end
  end

  def self.json_ld(site, page, titles)
    root = "#{site.config["url"]}/"
    url = site.config["url"] + page.data["permalink"]
    dirs = File.dirname(page.data["permalink"].delete_prefix("/").chomp("/")).split("/").reject { |d| d == "." }
    dirs = dirs.each_index.map { |i| dirs[0..i].join("/") }.select { |d| titles[d] }
    crumbs = [["Home", root]] + dirs.map { |d| [titles[d], "#{root}#{d}/"] } + [[page.data["title"], url]]
    graph = [{ "@type" => "BreadcrumbList", "itemListElement" => crumbs.each_with_index.map { |(name, link), i| { "@type" => "ListItem", "position" => i + 1, "name" => name, "item" => link } } }]
    unless page.data["pqc_rel"] == "news/index"
      article = { "@type" => "TechArticle", "headline" => page.data["title"], "description" => page.data["description"], "url" => url, "mainEntityOfPage" => url, "inLanguage" => site.config["lang"] }
      article["dateModified"] = page.data["edited"].to_s if page.data["edited"]
      article["author"] = { "@type" => "Person", "name" => site.config.dig("author", "name"), "url" => site.config.dig("author", "url") }
      article["isPartOf"] = { "@type" => "WebSite", "name" => site.config["title"], "url" => root }
      about = []
      about << { "@type" => "Thing", "name" => page.data["title"], "url" => page.data["website"] }.compact if page.data["website"].to_s.start_with?("https://")
      about << { "@type" => "Organization", "name" => page.data["vendor"] } if page.data["vendor"]
      article["about"] = about unless about.empty?
      graph << article.compact
    end
    JSON.generate({ "@context" => "https://schema.org", "@graph" => graph }).gsub("</", "<\\/")
  end

  def self.sitemap(site, pages)
    urls = pages.sort_by { |pg| pg.data["permalink"] }.map do |pg|
      lastmod = pg.data["edited"] ? "<lastmod>#{h(pg.data["edited"])}</lastmod>" : ""
      "<url><loc>#{h(site.config["url"] + pg.data["permalink"])}</loc>#{lastmod}</url>"
    end
    %(<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n#{urls.join("\n")}\n</urlset>\n)
  end
end

Jekyll::Hooks.register :pages, :pre_render do |page|
  next unless page.data["pqc_rel"]
  page.content = Pqc.facts(page) + Pqc.embed_proofs(page.content, page.site.data["proofs"] || {}, Pqc.news_items(page.site), page.site)
end

Jekyll::Hooks.register :pages, :post_convert do |page|
  page.content = Pqc.collapse(Pqc.colour(Pqc.dates(Pqc.autolink(page.content)))) if page.data["pqc_rel"]
end

Jekyll::Hooks.register :pages, :post_render do |page|
  next unless page.data["pqc_rel"] == "index"
  site = page.site.config
  page.output = page.output
    .sub(%r{<title>.*?</title>}m, "<title>#{site["title"]} | #{site["tagline"]}</title>")
    .gsub(/(property="og:title"|name="twitter:title"|property="twitter:title") content="Home"/, %(\\1 content="#{site["title"]}"))
    .gsub('"headline":"Home"', %("headline":"#{site["title"]}"))
    .gsub('"name":"Home","url"', %("name":"#{site["title"]}","url"))
end
