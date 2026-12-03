--[[
  Filtre Pandoc du livre Ubuntu Architecture
  -------------------------------------------
  1. Chemins d'images : écrits relatifs à illustrations/ dans le Markdown
     (ex. ![](togo/encre/maison.png)) → réécrits en illustrations/...
  2. Image absente → encart « À DESSINER » (le livre se compile toujours,
     même quand les dessins ne sont pas encore faits).
  3. Édition « finale » (variable d'environnement EDITION=finale) :
     - les blocs ::: note-auteur sont retirés ;
     - les passages [..]{.a-verifier} perdent leur surlignage.
]]

local EDITION = os.getenv("EDITION") or "travail"
local FINALE = EDITION == "finale"

local function existe(chemin)
  local f = io.open(chemin, "r")
  if f then f:close() return true end
  return false
end

local function est_externe(src)
  return src:match("^https?://") or src:match("^data:") or src:match("^/")
end

local function chemin_illustration(src)
  if est_externe(src) or src:match("^illustrations/") then return src end
  return "illustrations/" .. src
end

local function encart_a_dessiner(src, legende_inlines)
  local contenu = {
    pandoc.Para({ pandoc.Strong(pandoc.Str("À DESSINER")) }),
  }
  if legende_inlines and #legende_inlines > 0 then
    table.insert(contenu, pandoc.Para(legende_inlines))
  end
  table.insert(contenu, pandoc.Para({ pandoc.Code(src) }))
  return pandoc.Div(contenu, pandoc.Attr("", { "a-dessiner" }))
end

-- Figures (image seule dans un paragraphe, avec légende)
local function Figure(fig)
  local img = nil
  fig:walk({ Image = function(i) img = img or i end })
  if not img then return nil end
  local src = chemin_illustration(img.src)
  if est_externe(src) or existe(src) then
    return fig:walk({ Image = function(i) i.src = chemin_illustration(i.src); return i end }), false
  end
  local legende = pandoc.utils.blocks_to_inlines(fig.caption.long or {})
  local encart = encart_a_dessiner(img.src, legende)
  -- conserve les classes posées sur l'image ({.pleine-page} etc.)
  for _, c in ipairs(img.classes) do table.insert(encart.classes, c) end
  return encart, false
end

-- Images en ligne ou sans légende
local function Image(img)
  local src = chemin_illustration(img.src)
  if est_externe(src) or existe(src) then
    img.src = src
    return img
  end
  return pandoc.Span({ pandoc.Str("[À DESSINER : " .. img.src .. "]") },
    pandoc.Attr("", { "a-dessiner-inline" }))
end

local function Div(div)
  if FINALE and div.classes:includes("note-auteur") then
    return {}
  end
  return nil
end

local function Span(span)
  if FINALE and span.classes:includes("a-verifier") then
    return span.content
  end
  return nil
end

return {
  {
    traverse = "topdown",
    Figure = Figure,
    Image = Image,
    Div = Div,
    Span = Span,
  },
}
