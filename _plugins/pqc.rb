# Routes content/ pages, builds the navigation tree and embeds proofs.
require "cgi"

module Pqc
  SECTIONS = %w[algorithms protocols software platforms guidance contributing].freeze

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
    rows = (entry["summary"] || []).map { |k, v| "<tr><th>#{h(k)}</th><td>#{h(v)}</td></tr>" }.join
    <<~HTML
      <aside class="proof#{failed ? " failed" : ""}">
      <p class="proof-title"><strong>#{h(entry["title"] || id)}</strong> <span class="proof-tag">#{failed ? "could not check" : "observed"}</span></p>
      <p class="proof-cmd"><code>#{h(entry["command"])}</code></p>
      #{rows.empty? ? "" : "<table>#{rows}</table>"}
      <details><summary>Raw output</summary><pre>#{h(entry["raw"])}</pre></details>
      <p class="proof-meta">Checked #{h(entry["checked"].to_s[0, 10])}. Result last changed #{h(entry["changed"].to_s[0, 10])}. <a href="#{recipe}">Recipe</a></p>
      </aside>
    HTML
  end

  def self.embed_proofs(text, proofs)
    out = []
    fence = nil
    ids = nil
    text.each_line do |line|
      marker = line[/\A(`{3,})/, 1]
      if ids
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
      else
        fence = marker.length if marker
        out << line
      end
    end
    out.join
  end

  def self.facts(data)
    parts = []
    parts << "Vendor: #{h(data["vendor"])}" if data["vendor"]
    site = data["website"].to_s
    parts << %(<a href="#{h(site)}" rel="nofollow">#{h(site)}</a>) if site.start_with?("https://")
    parts << "<code>#{h(data["purl"])}</code>" if data["purl"]
    parts.empty? ? "" : %(<p class="pqc-facts">#{parts.join(" · ")}</p>\n\n)
  end

  class Generator < Jekyll::Generator
    priority :highest

    def generate(site)
      site.config["turnstile_key"] = ENV["TURNSTILE_SITE_KEY"].to_s
      pages = site.pages.select { |p| p.path.start_with?("content/") && p.path.end_with?(".md") }
      titles = {}
      pages.each do |page|
        rel = page.path.sub(%r{\Acontent/}, "").sub(/\.md\z/, "")
        page.data["pqc_rel"] = rel
        titles[File.dirname(rel)] = page.data["title"] if File.basename(rel) == "index"
      end
      vendors = titles.keys.reject { |dir| dir == "." || dir.include?("/") || SECTIONS.include?(dir) }.sort_by { |dir| titles[dir].to_s.downcase }

      pages.each do |page|
        rel = page.data["pqc_rel"]
        index = File.basename(rel) == "index"
        dir = File.dirname(rel)
        page.data["permalink"] = index ? (dir == "." ? "/" : "/#{dir}/") : "/#{rel}/"
        page.data["pqc_path"] = page.path
        page.data["pqc_source"] = File.read(site.in_source_dir(page.path), encoding: "UTF-8")
        parent = index ? File.dirname(dir) : dir
        if index && dir == "."
          page.data["nav_order"] = 0
        elsif parent == "."
          page.data["nav_order"] = SECTIONS.include?(dir) ? 900 + SECTIONS.index(dir) : 100 + (vendors.index(dir) || 99)
        elsif titles[parent]
          page.data["parent"] = titles[parent]
          grand = File.dirname(parent)
          page.data["grand_parent"] = titles[grand] if grand != "." && titles[grand]
        end
        page.data["has_children"] = true if index && dir != "." && pages.any? { |other| other != page && other.data["pqc_rel"].start_with?("#{dir}/") }
      end
    end
  end
end

Jekyll::Hooks.register :pages, :pre_render do |page|
  next unless page.data["pqc_rel"]
  body = Pqc.embed_proofs(page.content, page.site.data["proofs"] || {})
  history = "https://github.com/#{page.site.config["repo"]}/commits/main/#{page.data["pqc_path"]}"
  reviewed = page.data["reviewed"] ? "Last reviewed #{Pqc.h(page.data["reviewed"])}." : "Not yet reviewed."
  page.content = Pqc.facts(page.data) + body + %(\n\n<p class="pqc-reviewed">#{reviewed} <a href="#{history}">History</a> · <a href="/contributing/">How to contribute</a></p>\n)
end
