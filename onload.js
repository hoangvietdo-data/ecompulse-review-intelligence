/*! EcomPulse - 12/05/2026 */

(function() {
    const e = /(^|\.)shopee\./i.test(window.location.hostname);
    if (!e) return;
    const t = "ecompulse:shopeeMediaGuard";
    let o = !0,
        n = null,
        r = null;

    function l(e) {
        return !!e && ("AUDIO" === e.tagName || "VIDEO" === e.tagName)
    }

    function s(e) {
        if (!e) return;
        try {
            e.muted = !0, e.volume = 0, e.paused || e.pause()
        } catch (e) {}
    }

    function a() {
        try {
            document.querySelectorAll("audio,video").forEach(s)
        } catch (e) {}
    }

    function i() {
        n || (n = HTMLMediaElement.prototype.play, HTMLMediaElement.prototype.play = function() {
            if (!o) return n.apply(this, arguments);
            s(this);
            try {
                return Promise.reject(new DOMException("Autoplay blocked", "NotAllowedError"))
            } catch (e) {
                return Promise.reject(new Error("Autoplay blocked"))
            }
        })
    }

    function c() {
        r || (r = new MutationObserver(function(e) {
            if (!o) return;
            for (const t of e)
                for (const e of t.addedNodes) e && (l(e) && s(e), e.querySelectorAll && e.querySelectorAll("audio,video").forEach(s))
        }), function() {
            try {
                r.observe(document.documentElement || document, {
                    childList: !0,
                    subtree: !0
                })
            } catch (e) {}
        }())
    }

    function u(e) {
        o = !!e, o && a()
    }
    window.__ecompulseSetShopeeAudioBlockEnabled = u;

    function h() {
        i(), c(), o && a()
    }
    "undefined" != typeof chrome && chrome.storage && chrome.storage.local ? (chrome.storage.local.get({
        [t]: !0
    }, function(e) {
        o = !!e[t], h()
    }), chrome.storage.onChanged.addListener(function(e, n) {
        "local" === n && e && t in e && u(e[t].newValue)
    })) : h()
})();

function e(e) {
    return Math.max.apply(null, Object.keys(e).map(function(t) {
        return e[t]
    }))
}

function t(e, t) {
    return (t || ".") + e.replace(/[!"#$%&'()*+,.\/:;<=>?@[\\\]^`{|}~]/g, "\\$&").trim()
}

function o(e) {
    return (e.attr("class") || "").trim().split(/\s+/).filter(function(e) {
        return e.length > 0
    })
}

function n(e) {
    var t = $(e).children(),
        n = {},
        r = {};
    t.each(function() {
        if (!["script", "img", "meta", "style"].includes(this.nodeName.toLowerCase()) && $(this).text().trim().length) {
            var e = o($(this)).sort(),
                t = e.join(" ");
            t in r || (r[t] = 0), r[t]++, e.forEach(function(e) {
                e in n || (n[e] = 0), n[e]++
            })
        }
    });
    var l = Object.keys(r).filter(function(e) {
        return r[e] >= t.length / 2 - 2
    });
    if (l.length || (l = Object.keys(n).filter(function(e) {
            return n[e] >= t.length / 2 - 2
        })), $(e).width() * $(e).height() > 5e4 && t.length, !l.length || 1 === l.length && "" === l[0]) return {
        children: t.filter(function() {
            return this.nodeName ? !["script", "img", "meta", "style"].includes(this.nodeName.toLowerCase()) && !!$(this).text().trim().length : (console.log("EcomPulse skipped non-element node", this), !1)
        }),
        goodClasses: []
    };
    return {
        children: t.filter(function() {
            var e = !1,
                t = $(this);
            return l.forEach(function(o) {
                e |= function(e, t) {
                    for (var o = t.split(" "), n = 0; n < o.length; n++)
                        if (!e.hasClass(o[n])) return !1;
                    return !0
                }(t, o)
            }), e
        }),
        goodClasses: l
    }
}
var r = [],
    l = 0,
    s = 5;

function a(e) {
    e && e.length;
    var t = $("body").width() * $("body").height();
    $("body *").each(function() {
        if (area = this.offsetWidth * this.offsetHeight, !(isNaN(area) || area < .02 * t)) {
            var e = n(this),
                o = e.children,
                l = o.length;
            if (!(isNaN(l) || l < 3)) {
                var s = area * l * l;
                r.push({
                    sourceElement: this,
                    goodClasses: e.goodClasses,
                    area: area,
                    children: o,
                    text: o.text(),
                    score: s,
                    selector: w(this),
                    type: "selector"
                })
            }
        }
    }), r = r.sort((e, t) => t.score - e.score).slice(0, s), console.log("EcomPulse data sources detected:", r)
}

function i() {
    var e = (l + r.length - 1) % r.length;
    $(r[e].sourceElement).removeClass("ecompulse-source-selected"), $(r[e].children).removeClass("ecompulse-record-highlight"), $(r[l].sourceElement).addClass("ecompulse-source-selected"), $(r[l].children).addClass("ecompulse-record-highlight")
}

function c() {
    $("*").removeClass("ecompulse-source-selected"), $("*").removeClass("ecompulse-record-highlight")
}

function u(e) {
    return e.clone().children().remove().end().text()
}
var h, d, f = new Set;

function g(e) {
    var t = sha256.create();
    return t.update(e), t.hex()
}

function m(e) {
    if (null === localStorage.getItem("ecompulse:collection:fingerprints")) return !1;
    {
        const t = g(e),
            o = JSON.parse(localStorage.getItem("ecompulse:collection:fingerprints"));
        return o[o.length - 1] === t || o[o.length - 2] === t
    }
}

function v(e) {
    null === localStorage.getItem("ecompulse:collection:fingerprints") && localStorage.setItem("ecompulse:collection:fingerprints", JSON.stringify([]));
    const t = JSON.parse(localStorage.getItem("ecompulse:collection:fingerprints"));
    t.push(g(e)), localStorage.setItem("ecompulse:collection:fingerprints", JSON.stringify(t))
}

function p(e) {
    for (; e.length;) {
        if ($(e).length) return $(e);
        e = e.split(">").slice(1).join(">")
    }
    return null
}
var shopeeCommentScopingEnabled = !1,
    SHOPEE_COMMENT_SCOPE_SELECTOR = "div.shopee-product-comment-list",
    SHOPEE_COMMENT_SCOPE_QUERY_DELAY = 350;

function isShopeeScopedModeActive() {
    return shopeeCommentScopingEnabled && /(^|\.)shopee\./i.test(window.location.hostname)
}

function queryShopeeCommentScopeContainer() {
    const commentRoot = document.querySelector('div.shopee-product-comment-list');

    if (!commentRoot) {
        console.warn("EcomPulse review container not found");
        return;
    }
    return commentRoot
}

function withShopeeCommentScopeContainer(e) {
    setTimeout(function() {
        e(queryShopeeCommentScopeContainer())
    }, SHOPEE_COMMENT_SCOPE_QUERY_DELAY)
}

function convertShopeeScopeToSourceCandidate(e) {
    const commentBlocks = e.querySelectorAll(':scope > div');
    var t = $(commentBlocks),
        o = e.getBoundingClientRect();
    return {
        sourceElement: e,
        goodClasses: [],
        area: o.width * o.height,
        children: t,
        text: t.text(),
        score: o.width * o.height,
        selector: w(e),
        type: "shopee-comment-scope"
    }
}

function countStars(container) {
    if (!container) return 0;
    var svgs = container.querySelectorAll('svg'),
        count = 0;
    for (var e = 0; e < svgs.length; e++) {
        var classText = "";
        try {
            classText = svgs[e].className && typeof svgs[e].className === "object" && "baseVal" in svgs[e].className ? svgs[e].className.baseVal : (svgs[e].getAttribute("class") || "")
        } catch (t) {
            classText = svgs[e].getAttribute("class") || ""
        }
        if (classText.indexOf("icon-rating-solid") !== -1) count++;
        if (count >= 5) return 5
    }
    return count
}

function getScopedCommentRating(block) {
    if (!block) return 0;
    var ratingContainer = block.querySelector('div.rGdC5O');
    return countStars(ratingContainer)
}

function readPageAverageRating() {
    var node = document.querySelector('.product-rating-overview__rating-score');
    if (!node) return null;
    var raw = (node.textContent || "").trim();
    var match = raw.match(/\d+(?:[\.,]\d+)?/);
    if (!match) return null;
    var value = parseFloat(match[0].replace(",", "."));
    return isNaN(value) ? null : value.toFixed(1)
}

function parseMeta(node) {
    if (!node) return {
        time: null,
        variant: null,
        location: null
    };
    var raw = node.innerText.trim(),
        parts = raw.split('|').map(p => p.trim()),
        time = null,
        variant = null,
        location = null;
    parts.forEach(function(p) {
        if (/^\d{4}-\d{2}-\d{2}/.test(p)) {
            time = p;
            return
        }
        if (p.includes("Phân loại hàng")) {
            variant = p.replace("Phân loại hàng:", "").trim();
            return
        }
        location = p
    });
    return {
        time: time,
        variant: variant,
        location: location
    }
}

function respondWithCurrentSelection(e) {
    return r.length ? (l = Math.max(0, Math.min(l, r.length - 1)), i(), localStorage.removeItem("ecompulse:collection:fingerprints"), void e({
        sourceId: l,
        sourceSelector: r[l].selector,
        sourceProfile: r[l].sourceProfile,
        href: window.location.href,
        hostname: window.location.hostname
    })) : void e()
}

function detectDataSourcesWithShopeeCommentScope(e) {
    withShopeeCommentScopeContainer(function(t) {
        if (!t) return void e();
        r = [convertShopeeScopeToSourceCandidate(t)], l = 0, respondWithCurrentSelection(e)
    })
}
async function b(e, t) {
    if (t) {
        if (isShopeeScopedModeActive()) {
            const commentRoot = document.querySelector('div.shopee-product-comment-list');

            if (!commentRoot) {
                console.warn("EcomPulse review container not found");
                return e({
                    error: "Insight source not found"
                }), void console.log("EcomPulse insight source not found")
            }
            const commentBlocks = commentRoot.querySelectorAll(':scope > div');
            r.length || (r = [{}]);
            var c = $(commentBlocks);
            return r[l].sourceElement = commentRoot, r[l].children = c, r[l].goodClasses = [], r[l].text = c.text(), v(c.text()), i(), void b(e)
        }
        var s = p(t);
        if (console.log("EcomPulse collecting source records:", t, s), !s) return e({
            error: "Insight source not found"
        }), void console.log("EcomPulse insight source not found");
        r.length || (r = [{}]);
        var a = n(s),
            c = a.children;
        return m(c.text()) ? (e({
            error: "Dataset did not change. If more reviews are available, increase the collection pace wait time.",
            errorId: "finished"
        }), void console.log("EcomPulse dataset did not change")) : (r[l].sourceElement = s, r[l].children = c, r[l].goodClasses = a.goodClasses, r[l].text = c.text(), v(c.text()), i(), void b(e))
    }
    var h = [];
    if (isShopeeScopedModeActive()) {
        r[l].children.each(function() {
            var block = this;
            if (!block) return;
            if (!block.querySelector('div.YNedDV')) return;
            var $block = $(block),
                username = block.querySelector('a.InK5kS'),
                rating = getScopedCommentRating(block),
                meta = block.querySelector('div.XYk98l'),
                parsedMeta = parseMeta(meta),
                comment = $block.find('div.YNedDV').text().trim(),
                seller = $block.find('div.QSiE2A').text().trim(),
                mapped = {
                    comment: comment,
                    location: parsedMeta.location,
                    variant: parsedMeta.variant,
                    seller_reply: seller || ""
                },
                row = {
                    "/div.Username": username ? username.textContent.trim() : "Unknown",
                    "__field__:Rating": rating,
                    "/div.Time": parsedMeta.time,
                    "/div.location": mapped.location,
                    "/div.variant": mapped.variant,
                    "/div.comment": mapped.comment,
                    "/div.seller_reply": mapped.seller_reply
                };
            $block.find('span.K5v3lN').each(function() {
                var label = $(this).text().trim(),
                    value = $(this).next().text().trim();
                if (label && value) row["__field__:" + label] = value
            });
            console.log("EcomPulse review signal:", mapped.comment);
            console.log("EcomPulse variant signal:", mapped.variant);
            h.push(row)
        });
        return void e({
            data: h,
            averageRating: readPageAverageRating(),
            sourceId: l,
            sourceSelector: r[l].selector,
            goodClasses: r[l].goodClasses
        })
    }
    r[l].children.each(function() {
        var e = {},
            t = [];

        function n(o, n, r) {
            if (o) {
                var l = n + (r ? " " + r : ""),
                    s = l,
                    a = 0;
                t.forEach(e => {
                    e == n && a++
                }), a > 1 && (s = l + " " + a), e[s] = o
            }
        }! function e(r, l, s) {
            if (s.nodeName) {
                var a = l + "/" + s.nodeName.toLowerCase() + o(r).map(e => "." + e).join("");
                t.push(a), n(u(r).trim(), a), n(r.prop("href"), a, "href"), n(r.prop("src"), a, "src"), r.children().each(function() {
                    e($(this), a, this)
                })
            } else console.log("EcomPulse skipped unexpected node", s)
        }($(this), "", this), Object.keys(e).length && h.push(e)
	    }), e({
	        data: h,
	        averageRating: readPageAverageRating(),
	        sourceId: l,
	        sourceSelector: r[l].selector,
        goodClasses: r[l].goodClasses
    })
}

function w(e) {
    return $(e).trigger("mouseleave"), $(e).trigger("blur"), $(e).parents().addBack().not("html").not("body").map(function() {
        var e = this.tagName.toLowerCase();
        return "string" == typeof this.id && this.id.trim() && !this.id.match(/\d+/g) ? e += t(this.id, "#") : "string" == typeof this.className && this.className.trim() && (e += t(this.className).replace(/\s+/g, ".")), e
    }).get().join(">")
}

function x(e) {
    window.focus(), d = function(e) {
        $(this).is($(e.target)) && ($("*").removeClass("ecompulse-target-hover"), $(w(this)).last().addClass("ecompulse-target-hover"))
    };
    h = function(t) {
        return t.preventDefault(),
            function(t) {
                $("*").off("click", h).off("mouseenter", d), $(".ecompulse-target-hover").removeClass("ecompulse-target-hover"), $(".ecompulse-pagination-target").removeClass("ecompulse-pagination-target");
                var o = w(t.target);
                $(t.target).addClass("ecompulse-pagination-target"), console.log("EcomPulse pagination target selected:", o), e({
                    selector: o
                })
            }(t), !1
    }, $("*").click(h).on("mouseenter", d)
}
var y = !1;

function C(e) {
    var t = document.createEvent("MouseEvents");
    t.initMouseEvent("mousedown", !0, !0, window, 1, e.x, e.y, e.x, e.y, !1, !1, !1, !1, 0, null);
    var o = document.createEvent("MouseEvents");
    o.initMouseEvent("click", !0, !0, window, 1, e.x, e.y, e.x, e.y, !1, !1, !1, !1, 0, null);
    var n = document.createEvent("MouseEvents");
    n.initMouseEvent("mouseup", !0, !0, window, 1, e.x, e.y, e.x, e.y, !1, !1, !1, !1, 0, null), e.dispatchEvent(t), e.dispatchEvent(o), e.dispatchEvent(n)
}
async function N(e, t) {
    let o = e => {
            return new Promise((t, o) => {
                e.scrollTop + 5 >= 50 ? t(!0) : (e.scrollTop = e.scrollTop + 50, setTimeout(() => {
                    let o = e.scrollTop + 5 >= 50;
                    t(o)
                }, 10))
            })
        },
        n = (e, t) => new Promise((o, n) => {
            e.scrollTop = e.scrollTop + t, setTimeout(() => {
                o()
            }, 1e3)
        }),
        r = document.querySelector(e);
    for (; r;) {
        if (await o(r)) break;
        r = r.parentElement
    }
    if (console.log("EcomPulse scroll container candidate"), console.log(r), !r) return void t({
        error: "No dynamic review feed found"
    });
    let l = !1,
        s = !1,
        a = $(e).children().length,
        i = r.scrollTop;
    for (; !l && !s;) await n(r, 1e3), l = a != $(e).children().length, s = r.scrollTop == i, i = r.scrollTop;
    t({})
}

function T() {
    return new Promise(function(e, t) {
        console.log("EcomPulse loading additional marketplace records"), $("html, body").animate({
            scrollTop: $(document).height()
        }, 5e3), setTimeout(() => {
            e()
        }, 5e3)
    })
}

function E(e) {
    return new Promise(function(t, o) {
        var n = $(e.rows),
            s = 0,
            a = 50;
        n.length * a > 3e3 && (a = 3e3 / n.length), a < 10 && (a = 10), console.log("EcomPulse dynamic feed pacing", n.length, a);
        var c = setInterval(function() {
            var o = $(e.rows);
            if (o.length > n.length && r[l].sourceProfile.next_page && ((n = o).addClass("ecompulse-record-highlight"), i()), s >= n.length || s * a > 1e4) return clearInterval(c), void t();
            console.log("EcomPulse focusing review record:", n[s]), n[s].scrollIntoView(!1), s++
        }, a)
    })
}

function S(e, t, o) {
    var n = function(e) {
        for (; e.length;) {
            if ($(e).length) return $(e);
            e = e.split(">").slice(1).join(">")
        }
        return null
    }(e);
    return n ? (n.last().addClass("ecompulse-pagination-target"), o ? t({}) : ($("*").off("click", h).off("mouseenter", d), void setTimeout(function() {
        t({}), C(n.last()[0])
    }, 100))) : t(o ? {
        error: "Pagination target not found",
        errorId: "error"
    } : {
        error: "Collection complete. Export the EcomPulse insight dataset.",
        errorId: "finished"
    })
}

function I(e) {
    let t = document.documentElement.innerHTML;
    e({
        html: t = t.replace(/<\/?(!--)?(html|body|StartFragment|EndFragment)-*>/g, "")
    })
}

function j(e, t, o) {
    let n = (t = t.replace(".ecompulse-record-highlight", "").split(" "))[0].split("/").filter(e => e).slice(1).map(e => e.split(".").map(e => $.escapeSelector(e)).join("."));
    for (var r = 0; r < n.length; r++) {
        let t = e + " " + n.slice(0, r + 1).join(">"),
            o = t + ':not([class]:not([class=""]))';
        n[r].includes(".") || selectors_equivalent(t, o) || (n[r] = n[r] + ':not([class]:not([class=""]))')
    }
    n = n.join(">");
    let l = "";
    isNaN(t[t.length - 1]) ? n.length > 0 && (l = ":eq(0)") : l = `:eq(${+t[t.length-1]-1})`;
    n += l;
    o({
        selector: n
    })
}
chrome.runtime.onMessage.addListener(function(e, t, o) {
    return "detectDataSources" == e.action ? (shopeeCommentScopingEnabled = !!(e.options && e.options.shopeeCommentScoping), r = [], isShopeeScopedModeActive() ? detectDataSourcesWithShopeeCommentScope(o) : (a(e.sourceProfiles), respondWithCurrentSelection(o)), !0) : "selectNextDataSource" == e.action ? (isShopeeScopedModeActive() ? (o(), !0) : (!r.filter(e => !e.sourceProfile).length && (r = [], a(), l = -1), r.length ? (l = (l + 1) % r.length, respondWithCurrentSelection(o), !0) : (o(), !0))) : "collectSourceRecords" == e.action ? (isShopeeScopedModeActive() ? (withShopeeCommentScopeContainer(function(e) {
        e ? b(o, SHOPEE_COMMENT_SCOPE_SELECTOR) : o({
            error: "Insight source not found"
        })
    }), !0) : (b(o, e.selector), !0)) : "pickPaginationTarget" == e.action ? (x(o), !0) : "advancePagination" == e.action ? (S(e.selector, o), !0) : "scrollDown" === e.action ? (c(), N(e.selector, o), !0) : "markPaginationTarget" == e.action ? (S(e.selector, o, !0), !0) : "setMarketplaceMediaGuard" === e.action ? (window.__ecompulseSetShopeeAudioBlockEnabled && window.__ecompulseSetShopeeAudioBlockEnabled(e.enabled), o({}), !0) : void o({})
});
