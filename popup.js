/*! EcomPulse - 12/05/2026 */

function e(e, t, n, o, r, a, i) {
    var s = {},
        c = null,
        l = !1,
        d = !1,
        f = {
            urls: ["<all_urls>"],
            tabId: n,
            types: ["main_frame", "sub_frame", "stylesheet", "script", "font", "object", "xmlhttprequest", "other"]
        };

    function u() {
        !l && d && (i || function(e) {
            e(!0)
        })(function(e) {
            if (!e) return g();
            l || (l = !0, chrome.webRequest.onBeforeRequest.removeListener(p), chrome.webRequest.onCompleted.removeListener(h), chrome.webRequest.onErrorOccurred.removeListener(h), t())
        })
    }

    function p(e) {
        s[e.requestId] = 1, c = new Date
    }

    function h(e) {
        c && (delete s[e.requestId], Object.keys(s).length || g())
    }

    function g() {
        setTimeout(function() {
            new Date - c < r || Object.keys(s).length || u()
        }, r)
    }
    chrome.webRequest.onBeforeRequest.addListener(p, f), chrome.webRequest.onCompleted.addListener(h, f), chrome.webRequest.onErrorOccurred.addListener(h, f), (e || function(e) {
        e()
    })(function() {
        setTimeout(u, o), setTimeout(function() {
            d = !0, g()
        }, a)
    })
}

function t(e, t) {
    return t && (e += 1462), (Date.parse(e) - new Date(Date.UTC(1899, 11, 30))) / 864e5
}

function n(e, n) {
    for (var o = {}, r = {
            s: {
                c: 1e7,
                r: 1e7
            },
            e: {
                c: 0,
                r: 0
            }
        }, a = 0; a != e.length; ++a)
        for (var i = 0; i != e[a].length; ++i) {
            r.s.r > a && (r.s.r = a), r.s.c > i && (r.s.c = i), r.e.r < a && (r.e.r = a), r.e.c < i && (r.e.c = i);
            var s = {
                v: e[a][i]
            };
            if (null !== s.v) {
                var c = XLSX.utils.encode_cell({
                    c: i,
                    r: a
                });
                "number" == typeof s.v ? s.t = "n" : "boolean" == typeof s.v ? s.t = "b" : s.v instanceof Date ? (s.t = "n", s.z = XLSX.SSF._table[14], s.v = t(s.v)) : s.t = "s", o[c] = s
            }
        }
    return r.s.c < 1e7 && (o["!ref"] = XLSX.utils.encode_range(r)), o
}

function o(e, t) {
    e.data.unshift(e.fields);
    var o = new function e() {
            if (!(this instanceof e)) return new e;
            this.SheetNames = [], this.Sheets = {}
        },
        r = n(e.data);
    return o.SheetNames.push(t), o.Sheets[t] = r, XLSX.write(o, {
        type: "binary"
    })
}

function r(e) {
    try {
        e()
    } catch (e) {
        console.log("EcomPulse error:", e)
    }
}
import a from "./js/google-analytics.js";
var i = {
        id: parseInt(u("tabid")),
        url: u("url")
    },
    s = {},
    c = 1e3,
    l = null,
    selectedMarketplace = localStorage.getItem("ecompulse:selectedMarketplace") || null,
    SHOPEE_COMMENT_SCOPING_KEY = "ecompulse:shopeeReviewMode",
    filterState = {
        keyword: null,
        variant: null,
        sentiment: null
    },
    UI_LANG_KEY = "ecompulse:uiLanguage",
    currentLang = localStorage.getItem(UI_LANG_KEY) || "vi",
    UI_TEXT = {
        title: { vi: "EcomPulse — E-commerce Review Intelligence", en: "EcomPulse — E-commerce Review Intelligence" },
        refresh: { vi: "Làm mới", en: "Refresh" },
        changeDataSource: { vi: "Đổi nguồn dữ liệu", en: "Switch data source" },
        mapPagination: { vi: "Chọn luồng trang tiếp theo", en: "Map pagination flow" },
        startCollection: { vi: "Bắt đầu phân tích", en: "Start insight collection" },
        stopCollection: { vi: "Dừng phiên phân tích", en: "Stop collection" },
        autoLoadMore: { vi: "Tự động tải thêm", en: "Auto-load more" },
        infiniteScroll: { vi: "Tự động tải thêm", en: "Auto-load more" },
        shopeeCommentScope: { vi: "Chế độ review Shopee", en: "Shopee review mode" },
        minDelay: { vi: "Nhịp thu thập", en: "Collection pace" },
        maxDelay: { vi: "Giới hạn chờ tải", en: "Load wait limit" },
        seconds: { vi: "giây", en: "sec" },
        copyAll: { vi: "SAO CHÉP DATASET", en: "COPY DATASET" },
        editInsightTemplate: { vi: "SỬA MẪU INSIGHT", en: "EDIT INSIGHT TEMPLATE" },
        createInsightTemplate: { vi: "TẠO MẪU INSIGHT", en: "CREATE INSIGHT TEMPLATE" },
        resetColumns: { vi: "Đặt lại trường dữ liệu", en: "Reset fields" },
        rawData: { vi: "Dataset review", en: "Review Dataset" },
        totalComments: { vi: "Tổng review", en: "Total Reviews" },
        scannedRows: { vi: "Tín hiệu đã thu thập", en: "Signals Collected" },
        averageRating: { vi: "Đánh giá trung bình", en: "Average Rating" },
        variantCount: { vi: "Số biến thể", en: "Variants" },
        unknown: { vi: "Không xác định", en: "Unknown" },
        topCustomerPhrases: { vi: "Top Keywords", en: "Top Keywords" },
        feedbackThemes: { vi: "Nhóm insight phản hồi", en: "Insight Themes" },
        variantMentions: { vi: "Tín hiệu theo biến thể", en: "Variant Demand Signals" },
        insightSummary: { vi: "Tóm tắt market insight", en: "Market Insight Summary" },
        platform: { vi: "Sàn TMĐT:", en: "Marketplace:" },
        searchPlaceholder: { vi: "Nhập tín hiệu để tìm trong review...", en: "Enter a signal to find in reviews..." },
        search: { vi: "Tìm", en: "Search" },
        clear: { vi: "Xóa", en: "Clear" },
        resetFilter: { vi: "Reset filter", en: "Reset filter" },
        notEnoughPhrases: { vi: "Chưa có đủ phrase rõ nghĩa để thống kê.", en: "Not enough clear phrases to summarize." },
        comments: { vi: "Reviews", en: "Reviews" },
        showingComments: { vi: "Đang hiển thị", en: "Showing" },
        phrase: { vi: "phrase", en: "phrase" },
        group: { vi: "nhóm", en: "groups" }
    };

function tr(key) {
    return UI_TEXT[key] && UI_TEXT[key][currentLang] ? UI_TEXT[key][currentLang] : key
}

function translateColumnHeader(label) {
    var raw = (label || "").toString();
    var normalized = raw.trim().toLocaleLowerCase('vi-VN');
    var compact = normalized.split(/[\.\/\s:]+/).filter(Boolean).pop() || normalized;
    var map = {
        username: { vi: "Tên người dùng", en: "Username" },
        user: { vi: "Tên người dùng", en: "Username" },
        "tên người dùng": { vi: "Tên người dùng", en: "Username" },
        "người dùng": { vi: "Tên người dùng", en: "Username" },
        time: { vi: "Thời gian", en: "Time" },
        "thời gian": { vi: "Thời gian", en: "Time" },
        variant: { vi: "Phân loại", en: "Variant" },
        "phân loại": { vi: "Phân loại", en: "Variant" },
        comment: { vi: "Bình luận", en: "Comment" },
        "bình luận": { vi: "Bình luận", en: "Comment" },
        rating: { vi: "Rating", en: "Rating" }
    };
    return map[normalized] ? map[normalized][currentLang] : (map[compact] ? map[compact][currentLang] : raw)
}

function getDisplayHeaders(fields) {
    return fields.map(function(field) {
        var configured = s.config && s.config.headers ? s.config.headers[field] : null;
        return translateColumnHeader(configured || field)
    })
}

function applyLanguage() {
    if (currentLang !== "en") currentLang = "vi";
    document.title = tr("title");
    $("[data-i18n]").each(function() {
        var key = $(this).attr("data-i18n");
        $(this).text(tr(key));
    });
    $(".lang-option").removeClass("is-active").filter('[data-lang="' + currentLang + '"]').addClass("is-active");
    $("#wordChart .insight-title").text(tr("topCustomerPhrases"));
    $("#wordChart .platform-label").text(tr("platform"));
    $("#wordChart #wordKeyword").attr("placeholder", tr("searchPlaceholder"));
    $("#wordChart #wordSearchBtn").text(tr("search"));
    $("#wordChart #wordClearBtn").text(tr("clear"));
    $("#wordChart #resetFiltersBtn").text(tr("resetFilter"));
    $("#wordChart #keywordBars .phrase-section-title").text(tr("topCustomerPhrases"));
    $("#wordChart #phraseGroupSection .donut-title").text(tr("feedbackThemes"));
    $("#wordChart #variantSection .donut-title").text(tr("variantMentions"));
    $("#wordChart #highSignalInsight .donut-title").text(tr("insightSummary"));
    renderStats();
}

function bindLanguageToggle() {
    $(".language-toggle").off("click.lang").on("click.lang", ".lang-option", function() {
        currentLang = $(this).attr("data-lang") === "en" ? "en" : "vi";
        localStorage.setItem(UI_LANG_KEY, currentLang);
        applyLanguage();
        if (s && s.data && s.data.length) v();
    });
    applyLanguage();
}

function isShopeeHostname(e) {
    return !!e && /(^|\.)shopee\./i.test(e)
}

function isShopeeCommentScopingEnabled() {
    var e = localStorage.getItem(SHOPEE_COMMENT_SCOPING_KEY);
    return "true" === e || "1" === e
}

function resetPreviewStateAndRedetect() {
    try {
        L()
    } catch (e) {}
    $("#wordChart").remove();
    $("#analysisPanel").empty();
    $("#commentSummary").hide().empty();
    $("#hot").empty();
    p("", "error");
    p("", "inputError");
    p("", "finished");
    p("", "previewLimit");
    p("", "instructions");
    $("#content").hide();
    $("#wait").show();
    $("#waitHeader").show().text("Vui lòng đợi...");
    i.reloaded = !1;
    s.gettingNext = !1;
    s.collecting = !1;
    s.data = [];
    s.pages = 0;
    s.lastRows = 0;
    s.previewLength = 0;
    s.averageRating = null;
    s.failedToProcess = !1;
    s.processingError = null;
    R()
}
async function d() {
    null !== i.url.toLowerCase().match(/\/\/[a-z]+\.linkedin\.com/) ? ($("#waitHeader").hide(), p("EcomPulse chưa hỗ trợ phân tích tín hiệu từ LinkedIn. Nếu bạn có câu hỏi, vui lòng liên hệ: vietdohoang.work@gmail.com", "noResponseErr", !1, !0)) : (I(), setTimeout(function() {
        console.log("EcomPulse did not receive a page response"), $("#waitHeader").is(":visible") && y(!0)
    }, 5e4), $(window).resize(function() {
        v()
    }), R())
}

function f(e, t) {
    return (t || ".") + e.replace(/[!"#$%&'()*+,.\/:;<=>?@[\\\]^`{|}~]/g, "\\$&")
}

function u(e) {
    for (var t = window.location.search.substring(1).split("&"), n = 0; n < t.length; n++) {
        var o = t[n].split("=");
        if (decodeURIComponent(o[0]) == e) return decodeURIComponent(o[1])
    }
}

function p(e, t, n, o) {
    if ("" === e) return $("#" + t).hide();
    $("#" + t).show().text(e), n && L(e), o && a.fireEvent("insight_session_error", {
        url: s.startingUrl || i.url,
        msg: e
    })
}

function h(e) {
    var t = e.length,
        n = {
            "": 1 / 0
        },
        o = {},
        r = {},
        a = {},
        i = {},
        directFields = {},
        directFieldPrefix = "__field__:";

    function c(e) {
        return e in n ? n[e] : (n[e] = $(f(e)).length, n[e])
    }
    e.forEach(function(e) {
        for (var t in e) t in o || (o[t] = 0), o[t]++
    }), Object.keys(o).map(function(e) {
        return [o[e], e]
    }).forEach(function([n, o]) {
        if (0 === o.indexOf(directFieldPrefix)) {
            var directName = o.slice(directFieldPrefix.length).trim();
            if (!directName) return;
            directFields[directName] = !0, directName in a || (a[directName] = []), a[directName].push(o), directName in i || (i[directName] = 0), i[directName] += n;
            return;
        }
        var s = "",
            l = 1 / 0;
        o.split(" ")[0].split("/").slice(1).reverse().forEach(function(e) {
            e.split(".").slice(1).forEach(function(e) {
                l < 2 * t || c(e) >= l || (s = e, l = c(e))
            })
        });
        var d = o.split(" ")[1],
            f = 0,
            u = e.map(function(e) {
                return o in e
            });
        d && isNaN(d) && (s += " " + d), s in r ? (r[s].forEach(function(e, t) {
            if (!f) {
                var n = !0;
                e.forEach(function(e, t) {
                    n &= !(u[t] && e)
                }), n && (f = t + 1)
            }
        }), f ? r[s][f - 1] = r[s][f - 1].map(function(e, t) {
            return u[t] || e
        }) : (r[s].push(u), f = r[s].length), f > 1 && (s += " " + f)) : r[s] = [u], s in a || (a[s] = []), a[s].push(o), s in i || (i[s] = 0), i[s] += n
    });
    var l = {},
        d = {
            fields: r = Object.keys(a).filter(function(n) {
                var o = {},
                    r = [];
                return !(n in s.config.deletedFields) && (directFields[n] || (e.map(function(e) {
                    for (var t, i = 0; i < a[n].length; i++) a[n][i] in e && ((t = e[a[n][i]]) in o || (o[t] = 0), o[t]++);
                    r.push(t)
                }), Object.keys(o).length && o[Object.keys(o)[0]] == t ? (0, !1) : (r = JSON.stringify(r)) in l ? (0, !1) : (l[r] = 1, !(i[n] < .2 * t) || (0, !1))))
            }),
            data: e.map(function(e) {
                return r.map(function(t) {
                    for (var n = 0; n < a[t].length; n++)
                        if (a[t][n] in e) return e[a[t][n]];
                    return ""
                })
            })
        };
    return s.names = r, s.namePaths = a, d
}

function g(e) {
    return e.map(function(e) {
        return e in s.config.headers ? s.config.headers[e] : e
    })
}

function w(e) {
    var t = h(e);
    return t.fields = g(t.fields), t
}

function m(e) {
    for (var t = new ArrayBuffer(e.length), n = new Uint8Array(t), o = 0; o != e.length; ++o) n[o] = 255 & e.charCodeAt(o);
    return t
}

function b() {
    a.fireEvent("export_dataset", {
        hostName: s.hostName,
        startingUrl: s.startingUrl,
        dataLength: s.data.length
    }), (() => {
        let e = e => {
                let t = {};
                for (let n = 0; n < 4; n++) void 0 !== e[n] ? t[`selector${n}`] = e[n] : t[`selector${n}`] = "";
                return t
            },
            t = Object.keys(s.config.headers).length;
        t && j(!0).then(n => {
            let [o, r] = n;
            const i = e => r.find(t => t.field_id === e);
            let c = {
                sourceId: s.sourceId,
                hostName: s.hostName,
                startingUrl: s.startingUrl
            };
            if (t)
                for (name in s.config.headers) {
                    let t = i(s.config.headers[name]).selector.split(",").map(e => e.slice(-100)),
                        n = Object.assign(e(t), c, {
                            originalName: name,
                            newName: s.config.headers[name]
                        });
                    a.fireEvent("rename_dataset_field", n)
                }
        })
    })()
}

function v() {
    var e = h(s.data);
    var fullPreviewData = e.data;
    e.data = e.data.slice(0, c), s.previewLength = e.data.length;
    var t = $(".wtHolder").scrollTop(),
        n = $(".wtHolder").scrollLeft(),
        o = !1;
    $("#hot").empty();
    $("#analysisPanel").empty();
    // Fix layout jump when the insight dashboard re-renders while the user is scrolling.
    // getBoundingClientRect().y có thể âm => height bị phình to tạo khoảng trắng lớn.
    var hotRectY = 0;
    try {
        hotRectY = $("#hot").get(0).getBoundingClientRect().y || 0;
    } catch (e) {
        hotRectY = 0;
    }
    var hotHeight = Math.min(420, Math.max(240, $(window).height() - Math.max(0, hotRectY) - 20));

    function findColumnIndexByName(name) {
        var target = (name || "").toString().trim().toLocaleLowerCase('vi-VN');
        for (var col = 0; col < e.fields.length; col++) {
            var fieldName = (e.fields[col] || "").toString().trim().toLocaleLowerCase('vi-VN');
            var headerName = (s.config.headers[e.fields[col]] || "").toString().trim().toLocaleLowerCase('vi-VN');
            if (fieldName === target || headerName === target) return col;
        }
        return -1;
    }

    function rowArrayToNamedObject(row) {
        var out = {};
        for (var col = 0; col < e.fields.length; col++) {
            var fieldName = (e.fields[col] || "").toString().trim();
            var headerName = (s.config.headers[e.fields[col]] || "").toString().trim();
            if (fieldName) {
                out[fieldName] = row[col];
                out[fieldName.toLocaleLowerCase('vi-VN')] = row[col];
            }
            if (headerName) {
                out[headerName] = row[col];
                out[headerName.toLocaleLowerCase('vi-VN')] = row[col];
            }
        }
        return out;
    }

    var commentIndex = findColumnIndexByName("comment");
    var variantIndex = findColumnIndexByName("variant");

    // Detect user column (heuristic) for comment summary
    var userColIndex = -1;
    var userMaxScore = 0;
    for (var userCol = 0; userCol < e.fields.length; userCol++) {
        if (userCol === commentIndex) continue;
        var nonEmpty = 0;
        var distinct = new Set();
        var sampleSize = Math.min(e.data.length, 200);
        for (var userRow = 0; userRow < sampleSize; userRow++) {
            var userCell = e.data[userRow][userCol];
            if (typeof userCell !== 'string') continue;
            var uval = userCell.trim();
            if (!uval) continue;
            if (uval.length > 60) continue;
            if (uval.includes('http') || uval.includes('www')) continue;
            if ((uval.split(' ').length >= 4)) continue;
            if (/^\d+$/.test(uval)) continue;
            nonEmpty++;
            distinct.add(uval.toLocaleLowerCase('vi-VN'));
        }
        if (nonEmpty < 3 || distinct.size < 2) continue;
        var headerLabel = (s.config.headers[e.fields[userCol]] || e.fields[userCol] || '').toString();
        var headerBoost = /(user|author|name|người|tên|tác giả)/i.test(headerLabel) ? 1.5 : 1;
        var distinctRatio = distinct.size / nonEmpty;
        var score = headerBoost * distinctRatio * Math.log(nonEmpty + 1);
        if (score > userMaxScore) {
            userMaxScore = score;
            userColIndex = userCol;
        }
    }

    // Render dashboard summary above the insight dataset.
    var totalComments = 0;
    var uniqueUsers = new Set();
    var variants = new Set();
    for (var sumRow = 0; sumRow < fullPreviewData.length; sumRow++) {
        if (commentIndex !== -1) {
            var ccell = fullPreviewData[sumRow][commentIndex];
            if (typeof ccell === 'string') {
                if (ccell.trim()) totalComments++;
            } else if (ccell) {
                totalComments++;
            }
        }
        if (userColIndex !== -1) {
            var ucell = fullPreviewData[sumRow][userColIndex];
            if (typeof ucell === 'string') {
                var uv = ucell.trim();
                uv && uniqueUsers.add(uv.toLocaleLowerCase('vi-VN'));
            } else if (ucell) {
                uniqueUsers.add(String(ucell));
            }
        }
        if (variantIndex !== -1) {
            var vcell = fullPreviewData[sumRow][variantIndex];
            if (typeof vcell === 'string') {
                var vv = vcell.trim();
                vv && variants.add(vv.toLocaleLowerCase('vi-VN'));
            } else if (vcell) {
                variants.add(String(vcell));
            }
        }
    }
    var avgRating = s.averageRating !== null && typeof s.averageRating !== "undefined" && s.averageRating !== "" ? s.averageRating : "-";
    var variantCount = variantIndex !== -1 ? variants.size : "-";
    function makeSummaryCard(label, value) {
        return $("<div>", { class: "summary-card" })
            .append($("<span>", { class: "summary-label", text: label }))
            .append($("<span>", { class: "summary-value", text: value }))
    }
    var summaryEl = $("#commentSummary");
    summaryEl.empty()
        .append(makeSummaryCard(tr("totalComments"), totalComments))
        .append(makeSummaryCard(tr("scannedRows"), fullPreviewData.length))
        .append(makeSummaryCard(tr("averageRating"), avgRating))
        .append(makeSummaryCard(tr("variantCount"), variantCount))
        .css("display", "grid");

    var hotWidth = Math.max(320, Math.floor($("#datasetScroll").innerWidth() || $("#datasetSection").innerWidth() || $(window).width() - 20));
    new Handsontable($("#hot").get(0), {
        data: e.data,
        colHeaders: getDisplayHeaders(e.fields),
        wordWrap: !1,
        manualColumnResize: !0,
        width: hotWidth,
        height: hotHeight,
        afterRender: function() {
            o || (o = !0, $(".wtHolder").scrollTop(t), $(".wtHolder").scrollLeft(n))
        },
        modifyColWidth: function(e, t) {
            if (e > 300) return 300
        },
        cells: function(row, col) {
            if (col === variantIndex) {
                return {
                    renderer: function(instance, td, row, col, prop, value, cellProperties) {
                        Handsontable.renderers.TextRenderer.apply(this, arguments);
                        td.style.fontWeight = 'bold';
                        td.style.backgroundColor = '#d9edf7';
                    }
                };
            }
        },
        afterGetColHeader: function(t, n) {
            if (-1 != t) {
                $(n).children().length > 1 ? $(".hot-header", n).remove() : $(n).click(function() {
                    var e = this;
                    setTimeout(function() {
                        $(".header-input", e).trigger("focus")
                    }, 20)
                });
                var o = $("<div>", {
                        class: "hot-header"
                    }),
                    r = $("<div>", {
                        class: "header-input",
                        contenteditable: "true"
                    });
                s.config.headers[e.fields[t]] ? r.text(s.config.headers[e.fields[t]]) : r.text(n.firstChild.textContent), $(n).append(o), o.append(r), o.append($("<span>", {
                    class: "glyphicon glyphicon-remove remove-column",
                    style: "padding-top: 2.5px"
                }).click(function() {
                    s.config.deletedFields[e.fields[t]] = !0, S(), $("#resetColumns").show(), v()
                })), r.get(0).addEventListener("input", function(n) {
                    s.config.headers[e.fields[t]] = r.text(), S()
                }), n.firstChild.style.display = "none"

                // Tô kiểu cho header cột phân loại hàng (Shopee)
                if (t === variantIndex) {
                    $(n).css('font-weight', 'bold').css('background-color', '#d9edf7');
                }
            }
        },
        beforeOnCellMouseDown: function(e, t, n) {
            t.row < 0 && e.stopImmediatePropagation()
        }
    })

			    // Thống kê tần suất từ cho cột comment mà không chặn UI
			    if (commentIndex !== -1) {
			        setTimeout(function() {
			            var searchRows = (fullPreviewData || []).slice(0, 5000);
			            var comments = [];
			            for (var row = 0; row < searchRows.length; row++) {
			                var sourceRow = rowArrayToNamedObject(searchRows[row]);
			                var text = sourceRow.comment;
			                if (typeof text === 'string' && text.trim()) {
			                    comments.push({
			                        row: row + 1,
			                        text: text
			                    });
			                }
			            }

		            // Marketplace post-processing only; source collection behavior is unchanged.
		            const PLATFORM_RULES = {
		                shopee: {
		                    process: function(data) {
		                        return {
		                            comments: data || [],
		                            metadata: []
		                        };
		                    }
		                },
		                facebook: { process: (data) => ({ comments: data || [], metadata: [] }) },
		                instagram: { process: (data) => ({ comments: data || [], metadata: [] }) },
		                lazada: { process: (data) => ({ comments: data || [], metadata: [] }) },
		                tiktok: { process: (data) => ({ comments: data || [], metadata: [] }) }
		            };

		            function processDataByPlatform(data, platform) {
		                if (platform && PLATFORM_RULES[platform]) return PLATFORM_RULES[platform].process(data);
		                return { comments: data || [], metadata: [] };
		            }

			            // Shopee-specific logic uses the dataset field "variant" for variant distribution.
		            var processed = processDataByPlatform(comments, selectedMarketplace);
		            comments = processed.comments;

		            // Xoá biểu đồ cũ nếu có
		            $('#analysisPanel').empty();

		            var chartDiv = $('<div id="wordChart"></div>');
		            chartDiv.append($('<h3 class="insight-title"></h3>').text(tr("topCustomerPhrases")));

		            // Platform selector UI (horizontal, single-select)
		            var platformEl = $(`
		                <div class="platform-selector">
		                    <div class="platform-label"></div>
		                    <label class="platform-item"><input type="checkbox" class="platform-choice" value="facebook" /> Facebook</label>
		                    <label class="platform-item"><input type="checkbox" class="platform-choice" value="instagram" /> Instagram</label>
		                    <label class="platform-item"><input type="checkbox" class="platform-choice" value="shopee" /> Shopee</label>
		                    <label class="platform-item"><input type="checkbox" class="platform-choice" value="lazada" /> Lazada</label>
		                    <label class="platform-item"><input type="checkbox" class="platform-choice" value="tiktok" /> TikTok Shop</label>
		                </div>
		            `);
		            chartDiv.append(platformEl);

		            var controls = $(`
		                <div class="wordchart-controls">
		                    <input id="wordKeyword" class="form-control input-sm" type="text" />
		                    <button type="button" class="btn btn-default btn-sm" id="wordSearchBtn"></button>
		                    <button type="button" class="btn btn-default btn-sm" id="wordClearBtn"></button>
		                    <button type="button" class="btn btn-warning btn-sm" id="resetFiltersBtn"></button>
		                </div>
		            `);
		            var statusLine = $('<div id="commentSearchStatus" class="text-muted small" style="margin-top:6px;"></div>');
		            var matchesEl = $('<div id="commentMatches"></div>').hide();
		            var barsEl = $('<div id="keywordBars"></div>');
		            var donutRow = $('<div class="insight-donut-row"></div>');
		            var phraseGroupEl = $('<div id="phraseGroupSection" class="insight-donut-panel"></div>');
		            var variantEl = $('<div id="variantSection" class="insight-donut-panel"></div>').hide();
		            donutRow.append(phraseGroupEl).append(variantEl);
			            chartDiv.append(controls);
			            chartDiv.append(statusLine);
			            chartDiv.append(donutRow);
			            chartDiv.append(barsEl);
		            var insightMount = $('<div id="insightMount"></div>');
		            chartDiv.append(insightMount);
		            chartDiv.append(matchesEl);
		            applyLanguage();

		            // init + single-select behavior (checkbox giống radio, có thể toggle off)
		            if (selectedMarketplace) {
		                platformEl.find('.platform-choice[value="' + selectedMarketplace + '"]').prop('checked', !0);
		                platformEl.find('.platform-choice').not('[value="' + selectedMarketplace + '"]').prop('disabled', !0);
		            }
		            platformEl.on('change', '.platform-choice', function() {
		                var value = $(this).val();
		                var checked = $(this).is(':checked');
		                if (checked) {
		                    platformEl.find('.platform-choice').not(this).prop('checked', !1).prop('disabled', !0);
		                    $(this).prop('disabled', !1);
		                    selectedMarketplace = value;
		                } else {
		                    selectedMarketplace = null;
		                    platformEl.find('.platform-choice').prop('disabled', !1);
		                }
		                if (selectedMarketplace) localStorage.setItem("ecompulse:selectedMarketplace", selectedMarketplace);
		                else localStorage.removeItem("ecompulse:selectedMarketplace");
		                // Re-process insight data without touching source collection.
		                setTimeout(v, 0);
		            });

		            function normalizeText(s) {
		                return (s || '').toString().toLocaleLowerCase('vi-VN');
		            }

	            // High-Signal Insight
	            const DICTIONARY = {
	                buy: [
	                    "mua", "đặt", "order", "chốt", "lấy",
	                    "giá", "bao nhiêu", "bn", "nhiêu", "giá sao",
	                    "còn không", "còn ko", "còn hàng", "hết chưa",
	                    "ib", "inbox", "rep", "shop ơi", "tư vấn"
	                ],
	                complaint: [
	                    "lỗi", "hư", "kém", "dở", "fail",
	                    "chậm", "lâu", "delay", "chưa nhận",
	                    "đắt", "mắc", "giá cao",
	                    "không được", "ko được", "không ổn", "thất vọng"
	                ],
	                info: [
	                    "size", "form", "mặc", "chất liệu",
	                    "ở đâu", "địa chỉ", "chi nhánh",
	                    "cách", "hướng dẫn", "sao dùng",
	                    "bao lâu", "khi nào",
	                    "ship không", "cod", "freeship", "?"
	                ],
	                positive: [
	                    "ok", "ổn", "tốt", "đẹp", "xịn", "ưng", "hài lòng", "chuẩn", "đỉnh"
	                ],
	                noise: [
	                    "haha", "hihi", "kk", "lol", "ok nha", "ok nè", "chấm", ".", "..", "..."
	                ]
	            };
	            const PATTERNS = {
	                question: /\?/,
	                number: /\d+/,
	                negation: /(không|ko|k)/
	            };

	            function normalizeForMatch(text) {
	                return (text || "").toString().toLocaleLowerCase("vi-VN").trim().replace(/\s+/g, " ");
	            }

	            function tokenizeWords(text) {
	                var norm = normalizeForMatch(text);
	                // Prefer Unicode-aware tokenization when available
	                try {
	                    return norm.match(/[\p{L}\p{N}]+/gu) || [];
	                } catch (e) {
	                    return norm.match(/[0-9a-z\u00c0-\u024f\u1e00-\u1eff]+/gi) || [];
	                }
	            }

	            function splitDictionaryKeywords(keywords) {
	                var phrases = [];
	                var words = new Set();
	                (keywords || []).forEach(kw => {
	                    var k = normalizeForMatch(kw);
	                    if (!k || k === "?") return;
	                    if (/\s/.test(k)) {
	                        var pt = tokenizeWords(k);
	                        pt.length && phrases.push({
	                            kw: k,
	                            tokens: pt
	                        });
	                    } else {
	                        words.add(k);
	                    }
	                });
	                // ưu tiên phrase dài trước
	                phrases.sort((a, b) => (b.tokens.length - a.tokens.length) || (b.kw.length - a.kw.length));
	                return {
	                    phrases,
	                    words
	                };
	            }

		            var DICT = {
		                buy: splitDictionaryKeywords(DICTIONARY.buy),
		                complaint: splitDictionaryKeywords(DICTIONARY.complaint),
		                info: splitDictionaryKeywords(DICTIONARY.info),
		                positive: splitDictionaryKeywords(DICTIONARY.positive)
		            };

		            const PHRASE_STOPWORDS = new Set([
		                "mình","bạn","tôi","ta","tớ","tụi","bên","shop","shops","sp",
		                "này","kia","đó","đây","ấy","cái","con","chiếc","món","thứ",
		                "là","có","bị","được","cho","với","về","ở","từ","đến","khi",
		                "thì","mà","và","hay","hoặc","nhưng","nên","để","trong","ngoài",
		                "đã","đang","vẫn","cũng","còn","thấy","dùng","xài","làm","rồi","luôn","nữa"
		            ].map(normalizeForMatch));
		            const PHRASE_FILLER_SET = new Set([
		                "rất","khá","hơi","siêu","cực","quá","thật","thực","thì","lắm","vô","cùng"
		            ].map(normalizeForMatch));
		            const NOISE_SET = new Set(["haha", "hihi", "kk", "lol", "..."]);
		            const PHRASE_NEGATIONS = new Set(["không", "ko", "k", "chưa"].map(normalizeForMatch));
		            const PHRASE_DESCRIPTORS = new Set([
		                "tốt","ổn","ok","đẹp","xịn","rẻ","mạnh","nhanh","chậm","yếu","đắt","mắc",
		                "kém","tệ","xấu","mượt","êm","sạch","thơm","ngon","vừa","chật","rộng",
		                "ấm","lạnh","bền","nóng","nhẹ","nặng"
		            ].map(normalizeForMatch));
		            const PHRASE_WEAK_HEADS = new Set(["sản_phẩm", "hàng", "đồ", "item", "shop"].map(normalizeForMatch));
		            const TOKEN_ALIAS_MAP = {
		                "khong": "không",
		                "ko": "không",
		                "k": "không",
		                "ship": "giao_hàng",
		                "shipping": "giao_hàng"
		            };
		            const PHRASE_SEQUENCE_RULES = [
		                { from: ["âm", "thanh"], to: ["âm"] },
		                { from: ["giao", "hàng"], to: ["giao_hàng"] },
		                { from: ["vận", "chuyển"], to: ["giao_hàng"] },
		                { from: ["chất", "lượng"], to: ["chất_lượng"] },
		                { from: ["dịch", "vụ"], to: ["dịch_vụ"] },
		                { from: ["tư", "vấn"], to: ["tư_vấn"] },
		                { from: ["hỗ", "trợ"], to: ["hỗ_trợ"] },
		                { from: ["thiết", "kế"], to: ["thiết_kế"] },
		                { from: ["khách", "hàng"], to: ["khách_hàng"] },
		                { from: ["đóng", "gói"], to: ["đóng_gói"] },
		                { from: ["bao", "bì"], to: ["bao_bì"] },
		                { from: ["mẫu", "mã"], to: ["mẫu_mã"] },
		                { from: ["sản", "phẩm"], to: ["sản_phẩm"] }
		            ];
		            const ASPECT_GROUP_RULES = [
		                { id: "price", label: "Giá", tokens: new Set(["giá", "rẻ", "đắt", "mắc", "sale", "deal", "tiền", "phí"]) },
		                { id: "quality", label: "Chất lượng", tokens: new Set(["chất_lượng", "bền", "ổn", "tốt", "xịn", "lỗi", "hư", "kém", "tệ", "xấu", "mượt", "êm", "yếu", "mạnh"]) },
		                { id: "delivery", label: "Giao hàng", tokens: new Set(["giao_hàng", "ship", "nhanh", "chậm", "trễ", "delay"]) },
		                { id: "service", label: "Dịch vụ", tokens: new Set(["dịch_vụ", "tư_vấn", "rep", "inbox", "hỗ_trợ", "shop"]) },
		                { id: "packaging", label: "Đóng gói", tokens: new Set(["đóng_gói", "bao_bì", "hộp"]) },
		                { id: "size_fit", label: "Kích thước", tokens: new Set(["size", "form", "fit", "vừa", "chật", "rộng", "dài", "ngắn"]) },
		                { id: "appearance", label: "Thiết kế", tokens: new Set(["đẹp", "màu", "mẫu_mã", "thiết_kế"]) },
		                { id: "sound", label: "Âm thanh", tokens: new Set(["âm", "bass", "treble", "loa", "mic"]) },
		                { id: "battery", label: "Pin", tokens: new Set(["pin", "sạc", "nhiệt", "nóng"]) }
		            ];

		            function normalizePhraseToken(token) {
		                var key = normalizeForMatch(token);
		                if (!key) return "";
		                return TOKEN_ALIAS_MAP[key] || key;
		            }

		            function collapsePhraseSequences(tokens) {
		                var out = [];
		                for (var i = 0; i < tokens.length; i++) {
		                    var matched = null;
		                    for (var j = 0; j < PHRASE_SEQUENCE_RULES.length; j++) {
		                        var rule = PHRASE_SEQUENCE_RULES[j];
		                        var ok = !0;
		                        for (var k = 0; k < rule.from.length; k++) {
		                            if (tokens[i + k] !== rule.from[k]) {
		                                ok = !1;
		                                break;
		                            }
		                        }
		                        if (ok) {
		                            matched = rule;
		                            break;
		                        }
		                    }
		                    if (matched) {
		                        for (var n = 0; n < matched.to.length; n++) out.push(matched.to[n]);
		                        i += matched.from.length - 1;
		                        continue;
		                    }
		                    out.push(tokens[i]);
		                }
		                return out;
		            }

		            function isMeaningfulPhraseToken(token) {
		                return !!token && !PHRASE_STOPWORDS.has(token) && !PHRASE_FILLER_SET.has(token) && !NOISE_SET.has(token);
		            }

		            function prettyPhraseToken(token) {
		                return (token || "").replace(/_/g, " ");
		            }

		            function formatPhraseTokens(tokens) {
		                return (tokens || []).map(prettyPhraseToken).join(" ");
		            }

		            function capitalizeVi(text) {
		                if (!text) return "";
		                return text.charAt(0).toLocaleUpperCase('vi-VN') + text.slice(1);
		            }

		            function canonicalizePhraseTokens(tokens) {
		                var raw = (tokens || []).map(normalizePhraseToken).filter(Boolean);
		                if (raw.length < 2) return null;
		                var collapsed = collapsePhraseSequences(raw);
		                var cleaned = [];
		                for (var i = 0; i < collapsed.length; i++) {
		                    var token = collapsed[i];
		                    if (NOISE_SET.has(token)) continue;
		                    if (PHRASE_FILLER_SET.has(token)) continue;
		                    if (token.length < 2 && !PHRASE_NEGATIONS.has(token)) continue;
		                    cleaned.push(token);
		                }
		                if (cleaned.length < 2 || cleaned.length > 3) return null;
		                var meaningful = cleaned.filter(isMeaningfulPhraseToken);
		                if (meaningful.length < 2) return null;
		                if (PHRASE_WEAK_HEADS.has(meaningful[0]) && meaningful.length < 3) return null;
		                if (PHRASE_DESCRIPTORS.has(cleaned[0]) && !PHRASE_NEGATIONS.has(cleaned[0])) return null;
		                return {
		                    key: cleaned.join(" "),
		                    tokens: cleaned,
		                    display: formatPhraseTokens(cleaned)
		                };
		            }

		            function buildPhraseContext(text) {
		                var rawTokens = tokenizeWords(text)
		                    .map(normalizePhraseToken)
		                    .filter(Boolean)
		                    .filter(token => !NOISE_SET.has(token));
		                var baseTokens = collapsePhraseSequences(rawTokens).filter(token => !PHRASE_FILLER_SET.has(token) && !NOISE_SET.has(token));
		                var candidates = [];
		                var seen = new Set();
		                for (var size = 2; size <= 3; size++) {
		                    for (var i = 0; i <= rawTokens.length - size; i++) {
		                        var phrase = canonicalizePhraseTokens(rawTokens.slice(i, i + size));
		                        if (!phrase) continue;
		                        candidates.push(phrase);
		                        seen.add(phrase.key);
		                    }
		                }
		                return {
		                    baseTokens,
		                    candidateKeys: seen,
		                    candidates
		                };
		            }

		            function pickPhraseAnchor(tokens) {
		                for (var i = 0; i < tokens.length; i++) {
		                    if (!PHRASE_DESCRIPTORS.has(tokens[i]) && !PHRASE_STOPWORDS.has(tokens[i]) && !PHRASE_FILLER_SET.has(tokens[i])) return tokens[i];
		                }
		                return tokens[0] || "phrase";
		            }

		            function detectPhraseGroup(phrase) {
		                for (var i = 0; i < ASPECT_GROUP_RULES.length; i++) {
		                    var rule = ASPECT_GROUP_RULES[i];
		                    for (var j = 0; j < phrase.tokens.length; j++) {
		                        if (rule.tokens.has(phrase.tokens[j])) {
		                            return {
		                                id: rule.id,
		                                label: rule.label,
		                                anchor: pickPhraseAnchor(phrase.tokens)
		                            };
		                        }
		                    }
		                }
		                var anchor = pickPhraseAnchor(phrase.tokens);
		                return {
		                    id: "anchor:" + anchor,
		                    label: capitalizeVi(prettyPhraseToken(anchor)),
		                    anchor
		                };
		            }

		            function safePct(part, total) {
		                return total ? Math.round(part * 1000 / total) / 10 : 0;
		            }

		            function computePmi(bigramCount, totalBigrams, unigramA, unigramB, totalWords) {
		                if (!bigramCount || !totalBigrams || !unigramA || !unigramB || !totalWords) return 0;
		                var p12 = bigramCount / totalBigrams;
		                var p1 = unigramA / totalWords;
		                var p2 = unigramB / totalWords;
		                if (!p12 || !p1 || !p2) return 0;
		                return Math.log(p12 / (p1 * p2));
		            }

		            function selectPhraseCandidates(stats, phraseCount, relaxed) {
		                var minCount = phraseCount < 20 ? 1 : 2;
		                var minPmi = phraseCount < 20 ? 0.75 : 1.5;
		                if (relaxed) {
		                    minCount = 1;
		                    minPmi = 0.2;
		                }
		                return stats.filter(function(phrase) {
		                    if (phrase.commentCount < minCount) return !1;
		                    if (phrase.tokens.length === 2) return phrase.pmi >= minPmi;
		                    return phrase.componentPmi >= (minPmi - 0.2);
		                });
		            }

		            function buildPhraseAnalytics(items) {
		                var rows = items || [];
		                var phraseWindowCounts = {};
		                var phraseMeta = {};
		                var unigramCounts = {};
		                var totalWords = 0;
		                var totalBigramWindows = 0;

		                rows.forEach(function(item) {
		                    var ctx = item.phraseContext || buildPhraseContext(item.text || "");
		                    var rowSeen = new Set();
		                    ctx.baseTokens.forEach(function(token) {
		                        unigramCounts[token] = (unigramCounts[token] || 0) + 1;
		                        totalWords++;
		                    });
		                    ctx.candidates.forEach(function(candidate) {
		                        phraseWindowCounts[candidate.key] = (phraseWindowCounts[candidate.key] || 0) + 1;
		                        if (candidate.tokens.length === 2) totalBigramWindows++;
		                        if (!phraseMeta[candidate.key]) {
		                            phraseMeta[candidate.key] = {
		                                key: candidate.key,
		                                tokens: candidate.tokens,
		                                display: candidate.display,
		                                sampleComments: [],
		                                sampleRows: new Set(),
		                                sentiments: { positive: 0, complaint: 0, buy: 0, info: 0, other: 0 },
		                                rowRefs: new Set()
		                            };
		                        }
		                        if (rowSeen.has(candidate.key)) return;
		                        rowSeen.add(candidate.key);
		                        phraseMeta[candidate.key].rowRefs.add(item.row);
		                        phraseMeta[candidate.key].sentiments[item.sentiment] = (phraseMeta[candidate.key].sentiments[item.sentiment] || 0) + 1;
		                        if (!phraseMeta[candidate.key].sampleRows.has(item.row) && phraseMeta[candidate.key].sampleComments.length < 3) {
		                            phraseMeta[candidate.key].sampleRows.add(item.row);
		                            phraseMeta[candidate.key].sampleComments.push(item.text);
		                        }
		                    });
		                });

		                var phraseStats = Object.keys(phraseMeta).map(function(key) {
		                    var meta = phraseMeta[key];
		                    var tokens = meta.tokens;
		                    var pmi = 0;
		                    var componentPmi = 0;
		                    if (tokens.length === 2) {
		                        pmi = computePmi(
		                            phraseWindowCounts[key] || 0,
		                            totalBigramWindows,
		                            unigramCounts[tokens[0]] || 0,
		                            unigramCounts[tokens[1]] || 0,
		                            totalWords
		                        );
		                        componentPmi = pmi;
		                    } else {
		                        var leftKey = tokens[0] + " " + tokens[1];
		                        var rightKey = tokens[1] + " " + tokens[2];
		                        var leftPmi = computePmi(
		                            phraseWindowCounts[leftKey] || 0,
		                            totalBigramWindows,
		                            unigramCounts[tokens[0]] || 0,
		                            unigramCounts[tokens[1]] || 0,
		                            totalWords
		                        );
		                        var rightPmi = computePmi(
		                            phraseWindowCounts[rightKey] || 0,
		                            totalBigramWindows,
		                            unigramCounts[tokens[1]] || 0,
		                            unigramCounts[tokens[2]] || 0,
		                            totalWords
		                        );
		                        componentPmi = Math.min(leftPmi, rightPmi);
		                        pmi = (leftPmi + rightPmi) / 2;
		                    }
		                    return {
		                        key: key,
		                        tokens: tokens,
		                        display: meta.display,
		                        commentCount: meta.rowRefs.size,
		                        windowCount: phraseWindowCounts[key] || 0,
		                        sentiments: meta.sentiments,
		                        sampleComments: meta.sampleComments,
		                        rowRefs: meta.rowRefs,
		                        pmi: pmi,
		                        componentPmi: componentPmi
		                    };
		                }).sort(function(a, b) {
		                    return (b.commentCount - a.commentCount) || (b.componentPmi - a.componentPmi) || (b.tokens.length - a.tokens.length);
		                });

		                var selectedPhrases = selectPhraseCandidates(phraseStats, rows.length, !1);
		                if (!selectedPhrases.length) selectedPhrases = selectPhraseCandidates(phraseStats, rows.length, !0);
		                selectedPhrases = selectedPhrases.slice(0, 10);

		                var totalPhraseMentions = selectedPhrases.reduce(function(sum, phrase) {
		                    return sum + phrase.commentCount;
		                }, 0);
		                selectedPhrases.forEach(function(phrase) {
		                    phrase.share = safePct(phrase.commentCount, totalPhraseMentions);
		                    phrase.group = detectPhraseGroup(phrase);
		                    phrase.negativeRate = safePct(phrase.sentiments.complaint || 0, phrase.commentCount || 1);
		                    var signed = (phrase.sentiments.positive || 0) + (phrase.sentiments.complaint || 0);
		                    phrase.positiveRate = safePct(phrase.sentiments.positive || 0, signed || phrase.commentCount || 1);
		                });

		                var groupMap = {};
		                selectedPhrases.forEach(function(phrase) {
		                    var groupId = phrase.group.id;
		                    if (!groupMap[groupId]) {
		                        groupMap[groupId] = {
		                            id: groupId,
		                            label: phrase.group.label,
		                            phrases: [],
		                            count: 0,
		                            commentRows: new Set(),
		                            sentimentRows: { positive: new Set(), complaint: new Set(), buy: new Set(), info: new Set(), other: new Set() },
		                            sampleComments: []
		                        };
		                    }
		                    var group = groupMap[groupId];
		                    group.phrases.push(phrase);
		                    group.count += phrase.commentCount;
		                    phrase.rowRefs.forEach(function(row) {
		                        group.commentRows.add(row);
		                    });
		                    Object.keys(phrase.sentiments).forEach(function(sentiment) {
		                        if (!phrase.sentiments[sentiment]) return;
		                        rows.forEach(function(item) {
		                            if (!phrase.rowRefs.has(item.row)) return;
		                            if (item.sentiment === sentiment) group.sentimentRows[sentiment].add(item.row);
		                        });
		                    });
		                    phrase.sampleComments.forEach(function(sample) {
		                        if (group.sampleComments.length < 3 && group.sampleComments.indexOf(sample) === -1) group.sampleComments.push(sample);
		                    });
		                });

		                var groups = Object.values(groupMap).map(function(group) {
		                    var signedRows = group.sentimentRows.positive.size + group.sentimentRows.complaint.size;
		                    return {
		                        id: group.id,
		                        label: group.label,
		                        count: group.count,
		                        share: safePct(group.count, totalPhraseMentions),
		                        phrases: group.phrases.sort(function(a, b) { return b.commentCount - a.commentCount; }),
		                        sampleComments: group.sampleComments,
		                        uniqueCommentCount: group.commentRows.size,
		                        positiveRate: safePct(group.sentimentRows.positive.size, signedRows || group.commentRows.size || 1),
		                        negativeRate: safePct(group.sentimentRows.complaint.size, group.commentRows.size || 1)
		                    };
		                }).sort(function(a, b) {
		                    return b.count - a.count;
		                });

		                return {
		                    totalComments: rows.length,
		                    totalPhraseMentions: totalPhraseMentions,
		                    phrases: selectedPhrases,
		                    groups: groups,
		                    phraseMap: selectedPhrases.reduce(function(acc, phrase) {
		                        acc[phrase.key] = phrase;
		                        return acc;
		                    }, {}),
		                    groupMap: groups.reduce(function(acc, group) {
		                        acc[group.id] = group;
		                        return acc;
		                    }, {})
		                };
		            }

		            function hasPhrase(tokens, phraseTokens) {
		                if (!phraseTokens.length || tokens.length < phraseTokens.length) return !1;
		                for (var i = 0; i <= tokens.length - phraseTokens.length; i++) {
		                    var ok = !0;
	                    for (var j = 0; j < phraseTokens.length; j++) {
	                        if (tokens[i + j] !== phraseTokens[j]) {
	                            ok = !1;
	                            break;
	                        }
	                    }
	                    if (ok) return !0;
	                }
	                return !1;
	            }

	            function matchDictionary(tokens, dictSplit) {
	                var matched = [];
	                var seen = new Set();
	                // phrase trước
	                dictSplit.phrases.forEach(p => {
	                    if (hasPhrase(tokens, p.tokens)) {
	                        if (!seen.has(p.kw)) {
	                            matched.push(p.kw);
	                            seen.add(p.kw);
	                        }
	                    }
	                });
	                // word sau
	                for (var i = 0; i < tokens.length; i++) {
	                    var w = tokens[i];
	                    if (dictSplit.words.has(w) && !seen.has(w)) {
	                        matched.push(w);
	                        seen.add(w);
	                    }
	                }
	                return matched;
	            }

	            function isNoiseComment(text) {
	                var t = (text || '').toString().trim();
	                if (!t) return !0;
	                var norm = normalizeText(t);
	                if (DICTIONARY.noise.includes(norm)) return !0;
	                var compact = norm.replace(/\s+/g, '');
	                if ([".", "..", "..."].includes(compact)) return !0;
	                if (compact.length <= 4 && DICTIONARY.noise.includes(compact)) return !0;
	                return !1;
	            }

	            /**
	             * classifyComment(comment)
	             * - Normalize -> tokenize (KHÔNG match substring toàn câu)
	             * - Phrase match ưu tiên cao (multi-word trước)
	             * - Scoring (rule-based, có context) để giảm false-positive
	             *
	             * Output:
	             * {
	             *   type: "buy" | "complaint" | "info" | "positive" | "other",
	             *   matchedKeywords: string[],
	             *   score: { positive, complaint, buy, info }
	             * }
	             */
	            function classifyComment(comment) {
	                var norm = normalizeForMatch(comment);
	                var tokens = tokenizeWords(norm);
	                var tokenSet = new Set(tokens);

	                var score = {
	                    positive: 0,
	                    complaint: 0,
	                    buy: 0,
	                    info: 0
	                };
	                var matchedKeywords = [];
	                var seenKw = new Set();
	                var addKw = (kw) => {
	                    var k = normalizeForMatch(kw);
	                    if (!k) return;
	                    if (seenKw.has(k)) return;
	                    seenKw.add(k);
	                    matchedKeywords.push(kw);
	                };

	                var buyMatches = matchDictionary(tokens, DICT.buy);
	                var complaintMatches = matchDictionary(tokens, DICT.complaint);
	                var infoMatches = matchDictionary(tokens, DICT.info);
	                var positiveMatches = matchDictionary(tokens, DICT.positive);

	                // --- 1) Context phrases (ưu tiên cao) ---
	                // Positive context: "lâu trôi", "giữ lâu" => POSITIVE (tránh bị coi là complaint vì "lâu")
	                var POSITIVE_CONTEXT_PHRASES = [
	                    ["lâu", "trôi"],
	                    ["giữ", "lâu"]
	                ];
	                for (var i = 0; i < POSITIVE_CONTEXT_PHRASES.length; i++) {
	                    if (hasPhrase(tokens, POSITIVE_CONTEXT_PHRASES[i])) {
	                        score.positive += 2;
	                        addKw(POSITIVE_CONTEXT_PHRASES[i].join(" "));
	                        return {
	                            type: "positive",
	                            matchedKeywords,
	                            score
	                        };
	                    }
	                }

	                // Complaint context phrases (mạnh): chỉ những pattern này mới làm "lâu" trở thành complaint
	                var COMPLAINT_STRONG_PHRASES = [
	                    ["lâu", "quá"],
	                    ["ship", "lâu"],
	                    ["không", "được"],
	                    ["ko", "được"],
	                    ["xấu", "quá"],
	                    ["tệ", "quá"]
	                ];
	                for (var j = 0; j < COMPLAINT_STRONG_PHRASES.length; j++) {
	                    if (hasPhrase(tokens, COMPLAINT_STRONG_PHRASES[j])) {
	                        score.complaint += 2;
	                        addKw(COMPLAINT_STRONG_PHRASES[j].join(" "));
	                        return {
	                            type: "complaint",
	                            matchedKeywords,
	                            score
	                        };
	                    }
	                }

	                // --- 2) Phrase match ưu tiên (từ DICTIONARY) ---
	                // Priority order yêu cầu: positive phrase -> complaint phrase
	                var positivePhraseHit = (DICT.positive.phrases || []).find(p => hasPhrase(tokens, p.tokens));
	                if (positivePhraseHit) {
	                    score.positive += 2;
	                    addKw(positivePhraseHit.kw);
	                    return {
	                        type: "positive",
	                        matchedKeywords,
	                        score
	                    };
	                }

	                var complaintPhraseHit = (DICT.complaint.phrases || []).find(p => hasPhrase(tokens, p.tokens));
	                if (complaintPhraseHit) {
	                    // "giá cao" là complaint phrase: ưu tiên complaint để không bị BUY vì "giá"
	                    score.complaint += 2;
	                    addKw(complaintPhraseHit.kw);
	                    return {
	                        type: "complaint",
	                        matchedKeywords,
	                        score
	                    };
	                }

	                // --- 3) Scoring system ---
	                // POSITIVE (+2): các từ/phrase khen mạnh
	                var POSITIVE_STRONG_WORDS = new Set(["đẹp", "xịn", "tốt", "mịn", "ưng", "chuẩn", "đỉnh", "ổn"]);
	                if (positiveMatches.length) {
	                    // nếu match DICTIONARY positive thì tối thiểu +2 (đặc biệt)
	                    score.positive += 2;
	                    positiveMatches.forEach(addKw);
	                }
	                tokens.forEach(w => {
	                    if (POSITIVE_STRONG_WORDS.has(w)) {
	                        score.positive += 2;
	                        addKw(w);
	                    }
	                });
	                // phrase "hài lòng" (2 từ) - trong DICTIONARY positive nhưng scoring cũng nên ghi nhận rõ
	                if (hasPhrase(tokens, ["hài", "lòng"])) {
	                    score.positive += 2;
	                    addKw("hài lòng");
	                }

	                // COMPLAINT:
	                // - "lâu" một mình KHÔNG cộng complaint
	                // - chỉ cộng mạnh khi có pattern mạnh (đã xử lý ở trên) hoặc các keyword complaint khác có ngữ cảnh rõ
	                var COMPLAINT_STRONG_WORDS = new Set(["chậm", "delay", "đắt", "mắc", "fail", "lỗi", "hư", "kém", "dở", "thất", "vọng", "tệ", "xấu", "chật"]);
	                // note: "thất vọng" là phrase; nếu token rời vẫn ghi nhận nhẹ
	                tokens.forEach(w => {
	                    if (w === "lâu") return;
	                    if (COMPLAINT_STRONG_WORDS.has(w)) {
	                        score.complaint += 2;
	                        addKw(w);
	                    }
	                });
	                // "thất vọng" phrase
	                if (hasPhrase(tokens, ["thất", "vọng"])) {
	                    score.complaint += 2;
	                    addKw("thất vọng");
	                }
	                // "giá cao" / "giá đắt" / "giá mắc" => complaint context
	                if (hasPhrase(tokens, ["giá", "cao"]) || (tokenSet.has("giá") && (tokenSet.has("đắt") || tokenSet.has("mắc")))) {
	                    score.complaint += 2;
	                    addKw("giá cao");
	                }
	                // complaint dictionary word hits (trừ "lâu") cộng nhẹ để tránh false-positive
	                complaintMatches.forEach(kw => {
	                    if (normalizeForMatch(kw) === "lâu") return;
	                    score.complaint += 1;
	                    addKw(kw);
	                });

	                // BUY (+2): các tín hiệu mua hàng mạnh
	                var BUY_STRONG_WORDS = new Set(["mua", "giá", "ib", "inbox", "order", "đặt", "chốt", "lấy", "rep"]);
	                var hasBuyStrong = !1;
	                tokens.forEach(w => {
	                    if (BUY_STRONG_WORDS.has(w)) hasBuyStrong = !0;
	                });
	                if (hasBuyStrong || buyMatches.length) {
	                    score.buy += 2;
	                    buyMatches.forEach(addKw);
	                    tokens.forEach(w => {
	                        if (BUY_STRONG_WORDS.has(w)) addKw(w);
	                    });
	                }
	                // BUY phrases trong DICTIONARY cũng là tín hiệu mạnh
	                (DICT.buy.phrases || []).forEach(p => {
	                    if (hasPhrase(tokens, p.tokens)) {
	                        score.buy += 2;
	                        addKw(p.kw);
	                    }
	                });

	                // INFO (+1): dấu ? hoặc keyword info
	                if (PATTERNS.question.test(norm)) {
	                    score.info += 1;
	                    addKw("?");
	                }
	                if (infoMatches.length) {
	                    score.info += 1;
	                    infoMatches.forEach(addKw);
	                }

	                // --- 4) Decision ---
	                // Priority order: positive phrase -> complaint phrase -> scoring tổng -> fallback info/other
	                // Decision rules yêu cầu:
	                // - positive_score > complaint_score => positive
	                // - complaint_score > positive_score => complaint
	                // - buy_score cao => buy
	                // - info_score cao => info
	                var type = "other";
	                if (score.positive > score.complaint && score.positive >= 2) type = "positive";
	                else if (score.complaint > score.positive && score.complaint >= 2) type = "complaint";
	                else if (score.buy >= 2) type = "buy";
	                else if (score.info >= 1) type = "info";
	                else type = "other";

	                return {
	                    type,
	                    matchedKeywords,
	                    score
	                };
	            }

		            // --- Interactive cross-filter (single source of truth) ---
		            // Source review data (comments + metadata) -> apply filterState -> render UI
		            const PHRASE_FILTER_PREFIX = "__phrase__:";
		            const GROUP_FILTER_PREFIX = "__group__:";
		            var activePhraseAnalytics = null;

		            function formatPctText(value) {
		                var rounded = Math.round((value || 0) * 10) / 10;
		                return (rounded % 1 === 0 ? String(Math.round(rounded)) : rounded.toFixed(1)) + "%";
		            }

		            function buildPhraseFilterKey(key) {
		                return PHRASE_FILTER_PREFIX + key;
		            }

		            function buildGroupFilterKey(key) {
		                return GROUP_FILTER_PREFIX + key;
		            }

		            function getPhraseFilterKey(keyword) {
		                return typeof keyword === "string" && keyword.indexOf(PHRASE_FILTER_PREFIX) === 0 ? keyword.slice(PHRASE_FILTER_PREFIX.length) : null;
		            }

		            function getGroupFilterKey(keyword) {
		                return typeof keyword === "string" && keyword.indexOf(GROUP_FILTER_PREFIX) === 0 ? keyword.slice(GROUP_FILTER_PREFIX.length) : null;
		            }

		            function normalizeKeyword(kw) {
		                var phraseKey = getPhraseFilterKey(kw);
		                if (phraseKey) return phraseKey;
		                var groupKey = getGroupFilterKey(kw);
		                if (groupKey) return groupKey;
		                return normalizeForMatch(kw);
		            }

		            function getFilterKeywordLabel(keyword) {
		                var phraseKey = getPhraseFilterKey(keyword);
		                if (phraseKey && activePhraseAnalytics && activePhraseAnalytics.phraseMap[phraseKey]) return activePhraseAnalytics.phraseMap[phraseKey].display;
		                var groupKey = getGroupFilterKey(keyword);
		                if (groupKey && activePhraseAnalytics && activePhraseAnalytics.groupMap[groupKey]) return activePhraseAnalytics.groupMap[groupKey].label;
		                return keyword || "";
		            }

		            function getFilterMarkKeywords(keyword) {
		                var phraseKey = getPhraseFilterKey(keyword);
		                if (phraseKey && activePhraseAnalytics && activePhraseAnalytics.phraseMap[phraseKey]) return [activePhraseAnalytics.phraseMap[phraseKey].display];
		                var groupKey = getGroupFilterKey(keyword);
		                if (groupKey && activePhraseAnalytics && activePhraseAnalytics.groupMap[groupKey]) {
		                    return activePhraseAnalytics.groupMap[groupKey].phrases.slice(0, 5).map(function(phrase) {
		                        return phrase.display;
		                    });
		                }
		                return keyword ? [keyword] : [];
		            }

		            function coerceKeywordInputToFilterKey(keyword) {
		                var raw = (keyword || "").toString().trim();
		                if (!raw || !activePhraseAnalytics) return raw;
		                var norm = normalizeForMatch(raw);
		                for (var i = 0; i < activePhraseAnalytics.phrases.length; i++) {
		                    var phrase = activePhraseAnalytics.phrases[i];
		                    if (normalizeForMatch(phrase.display) === norm) return buildPhraseFilterKey(phrase.key);
		                }
		                for (var j = 0; j < activePhraseAnalytics.groups.length; j++) {
		                    var group = activePhraseAnalytics.groups[j];
		                    if (normalizeForMatch(group.label) === norm) return buildGroupFilterKey(group.id);
		                }
		                return raw;
		            }

		            function commentContainsKeyword(item, keyword) {
		                if (!keyword) return !1;
		                var phraseKey = getPhraseFilterKey(keyword);
		                if (phraseKey) return !!(item.phraseContext && item.phraseContext.candidateKeys && item.phraseContext.candidateKeys.has(phraseKey));
		                var groupKey = getGroupFilterKey(keyword);
		                if (groupKey && activePhraseAnalytics && activePhraseAnalytics.groupMap[groupKey]) {
		                    var group = activePhraseAnalytics.groupMap[groupKey];
		                    if (!item.phraseContext || !item.phraseContext.candidateKeys) return !1;
		                    return group.phrases.some(function(phrase) {
		                        return item.phraseContext.candidateKeys.has(phrase.key);
		                    });
		                }
		                var k = normalizeKeyword(keyword);
		                var tokens = tokenizeWords(item.text);
		                if (k.indexOf(" ") !== -1) {
		                    var parts = k.split(/\s+/).filter(Boolean);
		                    if (parts.length < 2) return !1;
		                    for (var i = 0; i <= tokens.length - parts.length; i++) {
		                        var ok = !0;
		                        for (var j = 0; j < parts.length; j++) {
		                            if (tokens[i + j] !== parts[j]) {
		                                ok = !1;
		                                break;
		                            }
		                        }
		                        if (ok) return !0;
		                    }
		                    return !1;
		                }
		                var set = new Set(tokens);
		                return set.has(k);
		            }

		            function getVariantForRow(rowNumber) {
			                if (selectedMarketplace !== "shopee") return null;
			                var idx = (rowNumber || 0) - 1;
			                if (idx < 0 || idx >= fullPreviewData.length) return "Unknown";
			                var sourceRow = rowArrayToNamedObject(fullPreviewData[idx] || []);
			                var value = sourceRow.variant;
			                if (typeof value !== "string") value = value == null ? "" : String(value);
			                value = value.trim();
			                return value || "Unknown";
			            }

		            // Do not mutate rawData
		            var rawData = comments.map(function(it) {
		                return {
		                    row: it.row,
		                    text: it.text,
		                    variant: getVariantForRow(it.row),
		                    sentiment: classifyComment(it.text).type,
		                    phraseContext: buildPhraseContext(it.text)
		                };
		            });
		            if (selectedMarketplace !== "shopee") filterState.variant = null;

		            function applyFilterState(data, state) {
		                var out = [];
		                var st = state || {};
		                for (var i = 0; i < data.length; i++) {
		                    var it = data[i];
		                    if (st.keyword && !commentContainsKeyword(it, st.keyword)) continue;
		                    if (st.variant && it.variant !== st.variant) continue;
		                    if (st.sentiment && it.sentiment !== st.sentiment) continue;
		                    out.push(it);
		                }
		                return out;
		            }

		            function escapeHtml(str) {
		                return (str || '').toString()
		                    .replace(/&/g, "&amp;")
		                    .replace(/</g, "&lt;")
		                    .replace(/>/g, "&gt;")
		                    .replace(/\"/g, "&quot;")
		                    .replace(/'/g, "&#39;");
		            }

			            function escapeRegExp(str) {
			                return (str || '').toString().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
			            }

			            function markKeywords(raw, keywords) {
			                // Đánh dấu theo "word/phrase boundary" để tránh sai kiểu: "giá" ≠ "giác"
			                var safe = escapeHtml(raw);
			                var kws = (keywords || [])
			                    .map(k => (k || '').toString().trim())
			                    .filter(Boolean)
			                    .filter(k => k !== "?")
			                    .sort((a, b) => b.length - a.length);
			                if (!kws.length) {
			                    // vẫn đánh dấu dấu '?' nếu có
			                    return (keywords || []).includes("?") ? safe.replace(/\?/g, '<span class="kw-hit">?</span>') : safe;
			                }

			                // Unicode-aware boundary: không đứng cạnh chữ/số (VN)
			                // Chrome hỗ trợ lookbehind + \p{}; fallback sẽ dùng regex thường
			                var boundaryLeft = "(?<![\\p{L}\\p{N}_])";
			                var boundaryRight = "(?![\\p{L}\\p{N}_])";
			                var parts = kws.map(k => {
			                    var esc = escapeRegExp(k);
			                    if (/\s+/.test(k)) return boundaryLeft + esc.replace(/\s+/g, "\\\\s+") + boundaryRight;
			                    return boundaryLeft + esc + boundaryRight;
			                });
			                var pattern = parts.join("|");
			                if (!pattern) return safe;
			                var re;
			                try {
			                    re = new RegExp(pattern, "giu");
			                } catch (e) {
			                    re = new RegExp(kws.map(escapeRegExp).join("|"), "gi");
			                }
			                var out = safe.replace(re, (m) => `<span class="kw-hit">${m}</span>`);
			                if ((keywords || []).includes("?")) out = out.replace(/\?/g, '<span class="kw-hit">?</span>');
			                return out;
			            }

		            function ensurePhraseTooltip() {
		                var tooltip = chartDiv.find('#phraseTooltip');
		                if (!tooltip.length) {
		                    tooltip = $('<div id="phraseTooltip" class="donut-tooltip phrase-tooltip"></div>').hide();
		                    chartDiv.append(tooltip);
		                }
		                return tooltip;
		            }

		            function bindTooltip($target, htmlBuilder) {
		                var tooltip = ensurePhraseTooltip();
		                $target.off('.phraseTip')
		                    .on('mouseenter.phraseTip', function(ev) {
		                        tooltip.show().html(htmlBuilder());
		                        tooltip.css({ left: (ev.clientX + 10) + 'px', top: (ev.clientY + 10) + 'px' });
		                    })
		                    .on('mousemove.phraseTip', function(ev) {
		                        tooltip.css({ left: (ev.clientX + 10) + 'px', top: (ev.clientY + 10) + 'px' });
		                    })
		                    .on('mouseleave.phraseTip', function() {
		                        tooltip.hide();
		                    });
		            }

		            function renderCommentList(filtered) {
			                matchesEl.empty().show();
			                var markWords = getFilterMarkKeywords(filterState.keyword);
		                var title = tr("comments") + ': ' + filtered.length;
		                if (filterState.keyword) title += ' • ' + tr("phrase") + '="' + getFilterKeywordLabel(filterState.keyword) + '"';
		                if (filterState.variant) title += ' • variant="' + filterState.variant + '"';
		                if (filterState.sentiment) title += ' • sentiment=' + filterState.sentiment.toUpperCase();
		                statusLine.text(title);

		                var maxShow = 60;
		                for (var i = 0; i < filtered.length && i < maxShow; i++) {
		                    var it = filtered[i];
		                    var item = $('<div class="comment-match"></div>');
		                    var meta = '#' + it.row + (it.variant ? (' • ' + it.variant) : '') + (it.sentiment ? (' • ' + it.sentiment.toUpperCase()) : '');
		                    item.append($('<div class="comment-match-meta"></div>').text(meta));
		                    if (markWords.length) item.append($('<div class="comment-match-text"></div>').html(markKeywords(it.text, markWords)));
		                    else item.append($('<div class="comment-match-text"></div>').text(it.text));
		                    matchesEl.append(item);
		                }
		                if (filtered.length > maxShow) {
		                    matchesEl.append($('<div class="text-muted small"></div>').text(tr("showingComments") + ' ' + maxShow + ' / ' + filtered.length + ' comment'));
		                }
		            }

		            function renderAll() {
		                // self-filter exclusion (Power BI style): each visual ignores its own filter
		                var forKeywords = applyFilterState(rawData, { ...filterState, keyword: null });
		                activePhraseAnalytics = buildPhraseAnalytics(forKeywords);
		                var forVariants = applyFilterState(rawData, { ...filterState, variant: null });
		                var forInsight = applyFilterState(rawData, { ...filterState, sentiment: null });
		                var filteredAll = applyFilterState(rawData, filterState);
		                if (getPhraseFilterKey(filterState.keyword) || getGroupFilterKey(filterState.keyword)) {
		                    chartDiv.find('#wordKeyword').val(getFilterKeywordLabel(filterState.keyword));
		                }

		                renderKeywordBars(activePhraseAnalytics);
		                renderPhraseGroupSection(activePhraseAnalytics);
		                renderVariantSection(forVariants);
		                renderInsight(forInsight);
		                renderCommentList(filteredAll);
		            }

			            function renderKeywordBars(analytics) {
			                barsEl.empty();
			                var phrases = analytics && analytics.phrases ? analytics.phrases : [];
			                if (!phrases.length) {
			                    barsEl.append($('<div class="text-muted"></div>').text(tr("notEnoughPhrases")));
			                    return;
			                }
			                barsEl.append($('<div class="phrase-section-title"></div>').text(tr("topCustomerPhrases")));
			                var maxCount = phrases[0].commentCount || 1;
			                phrases.forEach(function(phrase) {
			                    var phraseFilterKey = buildPhraseFilterKey(phrase.key);
			                    var pct = (phrase.commentCount / maxCount) * 100;
			                    var rowEl = $('<div class="word-row"></div>').data('phrase-key', phrase.key);
			                    rowEl.append($('<span class="word-label"></span>').text(phrase.display));
			                    var barContainer = $('<div class="word-bar-container" role="button" tabindex="0"></div>').attr('title', 'Nhấn để lọc bình luận theo phrase: ' + phrase.display);
			                    barContainer.append($('<div class="word-bar"></div>').css('width', pct + '%'));
			                    rowEl.append(barContainer);
			                    rowEl.append($('<span class="word-count"></span>').text(formatPctText(phrase.share)));
			                    rowEl.append($('<span class="word-meta"></span>').text(phrase.commentCount + ' comment'));

			                    if (filterState.keyword) {
			                        var activeGroupKey = getGroupFilterKey(filterState.keyword);
			                        if (filterState.keyword === phraseFilterKey || (activeGroupKey && phrase.group && phrase.group.id === activeGroupKey)) {
			                            rowEl.addClass('is-selected').removeClass('is-dimmed');
			                        } else {
			                            rowEl.removeClass('is-selected').addClass('is-dimmed');
			                        }
			                    }

			                    bindTooltip(rowEl, function() {
			                        var sample = phrase.sampleComments[0] || 'Chưa có comment mẫu.';
			                        return '<strong>' + escapeHtml(phrase.display) + '</strong><br>' +
			                            formatPctText(phrase.share) + ' • ' + phrase.commentCount + ' comment<br>' +
			                            escapeHtml(sample);
			                    });

			                    barContainer.on('click', function() {
			                        var key = $(this).closest('.word-row').data('phrase-key');
			                        var filterKey = buildPhraseFilterKey(key);
			                        var alreadySelected = filterState.keyword === filterKey;
			                        filterState.keyword = alreadySelected ? null : filterKey;
			                        chartDiv.find('#wordKeyword').val(alreadySelected ? '' : getFilterKeywordLabel(filterState.keyword));
			                        renderAll();
			                    }).on('keydown', function(ev) {
			                        if (ev.key === 'Enter' || ev.key === ' ') {
			                            ev.preventDefault();
			                            $(this).trigger('click');
			                        }
			                    });

			                    barsEl.append(rowEl);
			                });
			            }

			            function renderPhraseGroupSection(analytics) {
			                phraseGroupEl.empty();
			                var groups = analytics && analytics.groups ? analytics.groups : [];
			                if (!groups.length) return;
			                phraseGroupEl.append($('<h4 class="donut-title"></h4>').text(tr("feedbackThemes")));
			                var donutMount = $('<div class="donut-wrap"></div>');
			                phraseGroupEl.append(donutMount);
			                renderDonut(donutMount, groups.slice(0, 6).map(function(group) {
			                    return {
			                        id: group.id,
			                        value: group.label,
			                        count: group.count
			                    };
			                }));
			                var segs = donutMount.find('circle.donut-seg');
			                segs.each(function() {
			                    var $seg = $(this);
			                    var groupId = $seg.attr('data-id');
			                    var group = analytics.groupMap[groupId];
			                    if (!group) return;
			                    var activePhraseKey = getPhraseFilterKey(filterState.keyword);
			                    var selected = filterState.keyword === buildGroupFilterKey(group.id) || (activePhraseKey && analytics.phraseMap[activePhraseKey] && analytics.phraseMap[activePhraseKey].group.id === group.id);
			                    if (filterState.keyword) {
			                        if (selected) $seg.addClass('is-selected').removeClass('is-dimmed');
			                        else $seg.removeClass('is-selected').addClass('is-dimmed');
			                    } else {
			                        $seg.removeClass('is-selected is-dimmed');
			                    }
			                    bindTooltip($seg, function() {
			                        var topPhraseText = group.phrases.slice(0, 2).map(function(phrase) {
			                            return phrase.display;
			                        }).join(", ");
			                        var sample = group.sampleComments[0] || 'Chưa có comment mẫu.';
			                        return '<strong>' + escapeHtml(group.label) + '</strong><br>' +
			                            formatPctText(group.share) + ' • top: ' + escapeHtml(topPhraseText || '-') + '<br>' +
			                            escapeHtml(sample);
			                    });
			                    $seg.off('.groupFilter').on('click.groupFilter', function() {
			                        var filterKey = buildGroupFilterKey(group.id);
			                        filterState.keyword = filterState.keyword === filterKey ? null : filterKey;
			                        chartDiv.find('#wordKeyword').val(filterState.keyword ? getFilterKeywordLabel(filterState.keyword) : '');
			                        renderAll();
			                    });
			                });
			            }

			            function renderDonut($mount, slices) {
		                $mount.empty();
		                var total = slices.reduce((sum, s) => sum + s.count, 0);
		                if (!total) return;

		                var size = 120;
		                var r = 42;
		                var cx = 60, cy = 60;
		                var circ = 2 * Math.PI * r;
		                var colors = ["#2b78e4", "#f6b26b", "#6aa84f", "#cc0000", "#8e7cc3", "#00a2ae"];

		                var svgParts = [];
		                svgParts.push(`<svg class="donut" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">`);
		                svgParts.push(`<g transform="rotate(-90 ${cx} ${cy})">`);
		                svgParts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eee" stroke-width="14"></circle>`);

		                var offset = 0;
			                for (var i = 0; i < slices.length; i++) {
			                    var s = slices[i];
			                    var frac = s.count / total;
			                    var dash = frac * circ;
			                    var gap = circ - dash;
			                    var color = colors[i % colors.length];
			                    svgParts.push(
			                        `<circle class="donut-seg" data-id="${String(s.id || "").replace(/\"/g, '&quot;')}" data-value="${String((s.label || s.value)).replace(/\"/g, '&quot;')}" data-count="${s.count}" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="14" stroke-dasharray="${dash} ${gap}" stroke-dashoffset="${-offset}"></circle>`
			                    );
			                    offset += dash;
			                }
		                svgParts.push(`</g>`);
		                svgParts.push(`<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-size="12" fill="#333">${total}</text>`);
		                svgParts.push(`</svg>`);

		                var legend = $('<div class="donut-legend"></div>');
		                slices.forEach((s, idx) => {
		                    var pct = Math.round(100 * s.count / total);
		                    var row = $('<div class="donut-legend-row"></div>');
		                    row.append($('<span class="donut-dot"></span>').css('background', colors[idx % colors.length]));
		                    row.append($('<span class="donut-name"></span>').text(s.label || s.value));
		                    row.append($('<span class="donut-count"></span>').text(s.count + ' • ' + pct + '%'));
		                    legend.append(row);
		                });

		                $mount.append($(svgParts.join("")));
		                $mount.append(legend);
		            }

				    function renderVariantSection(dataForVariants) {
				                if (selectedMarketplace !== "shopee") {
				                    variantEl.hide().empty();
				                    donutRow.removeClass('has-variant');
				                    return;
				                }
				                var variantMap = {};
				                (dataForVariants || []).forEach(it => {
				                    var v = it && it.variant ? it.variant : "Unknown";
				                    variantMap[v] = (variantMap[v] || 0) + 1;
				                });
				                var variants = Object.entries(variantMap)
				                    .sort((a, b) => b[1] - a[1])
				                    .map(([value, count]) => ({ value, count }));
			                if (!variants.length) {
			                    variantEl.hide().empty();
			                    donutRow.removeClass('has-variant');
			                    return;
			                }

			                variantEl.show().empty();
			                donutRow.addClass('has-variant');
			                variantEl.append($('<h4 class="donut-title"></h4>').text(tr("variantMentions")));
			                var donutMount = $('<div class="donut-wrap"></div>');
			                variantEl.append(donutMount);

			                // Render donut from filteredData (self-filter exclusion handled in renderAll)
			                renderDonut(donutMount, variants.slice(0, 6).map(v => ({
			                    value: v.value,
			                    count: v.count
			                })));

			                // Tooltip (positioned near cursor)
			                var tooltip = chartDiv.find('#donutTooltip');
			                if (!tooltip.length) {
			                    tooltip = $('<div id="donutTooltip" class="donut-tooltip"></div>').hide();
			                    chartDiv.append(tooltip);
			                }

			                // Add interaction to donut segments
			                var total = variants.reduce((s, v) => s + v.count, 0);
			                var segs = donutMount.find('circle.donut-seg');
			                segs.each(function() {
			                    var $seg = $(this);
			                    var val = $seg.attr('data-value');
			                    var cnt = parseInt($seg.attr('data-count') || '0', 10) || 0;
			                    var pct = total ? Math.round(100 * cnt / total) : 0;

			                    var selected = filterState.variant && filterState.variant === val;
			                    if (filterState.variant) {
			                        if (selected) $seg.addClass('is-selected').removeClass('is-dimmed');
			                        else $seg.removeClass('is-selected').addClass('is-dimmed');
			                    } else {
			                        $seg.removeClass('is-selected is-dimmed');
			                    }

			                    $seg.off('.donut')
			                        .on('mouseenter.donut', function() {
			                            $seg.addClass('is-hover');
			                            tooltip.show().text(val + ' • ' + cnt + ' (' + pct + '%)');
			                        })
				                        .on('mousemove.donut', function(ev) {
				                            // position: fixed => dùng clientX/clientY
				                            tooltip.css({ left: (ev.clientX + 10) + 'px', top: (ev.clientY + 10) + 'px' });
				                        })
			                        .on('mouseleave.donut', function() {
			                            $seg.removeClass('is-hover');
			                            tooltip.hide();
			                        })
			                        .on('click.donut', function() {
			                            var already = filterState.variant === val;
			                            filterState.variant = already ? null : val;
			                            renderAll();
			                        });
			                });
			            }

			            // Manual keyword -> keyword filter (cross-filter)
		            chartDiv.find('#wordKeyword').on('keydown', function(ev) {
		                if (ev.key === 'Enter') {
		                    ev.preventDefault();
		                    var val = $(this).val().toString().trim();
		                    filterState.keyword = val ? coerceKeywordInputToFilterKey(val) : null;
		                    renderAll();
		                }
		            });
		            chartDiv.find('#wordSearchBtn').on('click', function() {
		                var val = chartDiv.find('#wordKeyword').val().toString().trim();
		                filterState.keyword = val ? coerceKeywordInputToFilterKey(val) : null;
		                renderAll();
		            });
		            chartDiv.find('#wordClearBtn').on('click', function() {
		                chartDiv.find('#wordKeyword').val('');
		                filterState.keyword = null;
		                renderAll();
		            });

			            function buildPhraseInsights(analytics) {
			                var groups = analytics && analytics.groups ? analytics.groups : [];
			                if (!groups.length) return ['Chưa có đủ phrase có PMI rõ ràng để sinh insight.'];

			                var lines = [];
			                var topGroup = groups[0];
			                var priceGroup = groups.find(function(group) { return group.id === "price"; }) || null;
			                var qualityGroup = groups.find(function(group) { return group.id === "quality"; }) || null;

			                if (topGroup && topGroup.share > 40) {
			                    lines.push('Người dùng tập trung nhiều vào ' + topGroup.label + ' (' + formatPctText(topGroup.share) + '), cho thấy đây là yếu tố ảnh hưởng chính đến quyết định mua.');
			                }

			                var unstableGroup = groups.find(function(group) {
			                    return group.share >= 20 && group.negativeRate > 25;
			                });
			                if (unstableGroup) {
			                    lines.push('Mặc dù ' + unstableGroup.label + ' được nhắc đến nhiều (' + formatPctText(unstableGroup.share) + '), nhưng tỷ lệ phản hồi tiêu cực cao (' + formatPctText(unstableGroup.negativeRate) + ') -> cho thấy trải nghiệm chưa ổn định.');
			                }

			                if (priceGroup && qualityGroup && priceGroup.positiveRate > qualityGroup.positiveRate + 10) {
			                    lines.push('Người dùng đánh giá tích cực về giá hơn chất lượng, cho thấy sản phẩm đang cạnh tranh theo hướng "giá trị" hơn là "hiệu năng".');
			                }

			                var secondaryGroup = groups.find(function(group) {
			                    return group.share < 25 && group.positiveRate > 85;
			                });
			                if (secondaryGroup) {
			                    lines.push('Mặc dù ' + secondaryGroup.label + ' không phải yếu tố chính (' + formatPctText(secondaryGroup.share) + '), nhưng nhận được phản hồi rất tích cực (' + formatPctText(secondaryGroup.positiveRate) + ') -> có thể khai thác thêm trong nội dung marketing.');
			                }

			                if (topGroup && topGroup.share < 35) {
			                    lines.push('Phản hồi người dùng phân tán giữa nhiều yếu tố, chưa có yếu tố nổi bật -> sản phẩm chưa có định vị rõ ràng.');
			                }

			                var bestSentimentGroup = groups
			                    .filter(function(group) { return group.id !== topGroup.id && group.share >= 10; })
			                    .sort(function(a, b) { return b.positiveRate - a.positiveRate; })[0];
			                if (topGroup && bestSentimentGroup && topGroup.share > bestSentimentGroup.share && bestSentimentGroup.positiveRate > topGroup.positiveRate + 12) {
			                    lines.push(topGroup.label + ' được nhắc đến nhiều hơn nhưng ' + bestSentimentGroup.label + ' lại được đánh giá tích cực hơn -> tồn tại khoảng cách giữa kỳ vọng và trải nghiệm.');
			                }

			                if (!lines.length && groups.length > 1) {
			                    lines.push(groups[0].label + ' (' + formatPctText(groups[0].share) + ') và ' + groups[1].label + ' (' + formatPctText(groups[1].share) + ') đang là hai nhóm phrase nổi bật nhất trong phản hồi hiện tại.');
			                }

			                return lines.slice(0, 3);
			            }

			            function renderInsight(dataForInsight) {
			                insightMount.empty();
			                var analytics = buildPhraseAnalytics(dataForInsight || []);
			                var insightEl = $('<div id="highSignalInsight"></div>');
			                insightEl.append($('<h4 class="donut-title"></h4>').text(tr("insightSummary")));
			                insightEl.append($('<div class="insight-line text-muted small"></div>').text('PMI + collocation • ' + analytics.phrases.length + ' phrase • ' + analytics.groups.length + ' ' + tr("group")));

			                var lines = buildPhraseInsights(analytics);
			                lines.forEach(function(line) {
			                    insightEl.append($('<div class="insight-line insight-box-line"></div>').text(line));
			                });

			                var sentimentCounts = { positive: 0, complaint: 0, buy: 0, info: 0 };
			                (dataForInsight || []).forEach(function(item) {
			                    if (sentimentCounts[item.sentiment] !== undefined) sentimentCounts[item.sentiment]++;
			                });

			                var statWrap = $('<div class="insight-stats"></div>');
			                ['positive', 'complaint', 'buy', 'info'].forEach(function(key) {
			                    var label = key.toUpperCase();
			                    var itemCount = sentimentCounts[key] || 0;
			                    var pct = safePct(itemCount, (dataForInsight || []).length);
			                    statWrap.append($('<div class="insight-stat" role="button" tabindex="0"></div>').attr('data-filter', key).text(label + ': ' + formatPctText(pct) + ' (' + itemCount + ')'));
			                });
			                insightEl.append(statWrap);

			                insightEl.find('.insight-stat').each(function() {
			                    var $b = $(this);
			                    var key = $b.data('filter');
			                    if (!filterState.sentiment) $b.removeClass('is-active is-dimmed');
			                    else if (filterState.sentiment === key) $b.addClass('is-active').removeClass('is-dimmed');
			                    else $b.removeClass('is-active').addClass('is-dimmed');
			                });

			                insightEl.off('.sent').on('click.sent', '.insight-stat', function() {
			                    var key = $(this).data('filter');
			                    if (!key) return;
			                    filterState.sentiment = filterState.sentiment === key ? null : key;
			                    renderAll();
			                }).on('keydown.sent', '.insight-stat', function(ev) {
			                    if (ev.key === 'Enter' || ev.key === ' ') {
			                        ev.preventDefault();
			                        $(this).trigger('click');
			                    }
			                });

			                insightMount.append(insightEl);
			            }

			            chartDiv.find('#resetFiltersBtn').off('click').on('click', function() {
			                filterState.keyword = null;
			                filterState.variant = null;
			                filterState.sentiment = null;
			                chartDiv.find('#wordKeyword').val('');
			                renderAll();
			            });

			            // First render
			            renderAll();

		            $('#analysisPanel').append(chartDiv);
		            applyLanguage();
		        }, 100);
		    }
	}

function S() {
    localStorage.setItem(s.configName, JSON.stringify(s.config))
}

function y(e) {
    $("#waitHeader").hide(), p("EcomPulse chưa xác định được nguồn insight e-commerce phù hợp trên trang này. Phiên phân tích đã được ghi nhận để cải thiện hỗ trợ trong tương lai.", "noResponseErr", !1, !0)
}

function k() {
    return localStorage.getItem("ecompulse:paginationSelector:" + s.hostName)
}

function x(e, t) {
    if (!e) return i.reloaded ? y() : (i.reloaded = !0, chrome.tabs.reload(i.id, {}, function() {
        chrome.tabs.onUpdated.addListener(function e(t, n) {
            "complete" === n.status && t === i.id && (chrome.tabs.onUpdated.removeListener(e), R())
        })
    }));
    s.sourceId = e.sourceId, s.collecting = !1, s.failedToProcess = !1, s.processingError = null, s.sourceSelector = e.sourceSelector, s.startingUrl = e.href, s.hostName = e.hostname, s.previewLength = 0, s.configName = "ecompulse:sourceConfig:" + e.hostname, s.config = JSON.parse(localStorage.getItem(s.configName)) || {
        headers: {},
        deletedFields: {},
        collectionDelay: 1e3,
        maxWait: 2e4
    }, r(t ? () => a.firePageViewEvent(s.hostName, s.startingUrl) : () => a.fireEvent("switch_data_source", {
        hostName: s.hostName,
        startingUrl: s.startingUrl
    })), Object.keys(s.config.deletedFields).length && $("#resetColumns").show();
    var n = N(i.url);
    $("#changeDataSource").show(), s.config.autoLoadMoreChecked && ($("#mapPagination").hide(), $("#startCollection").show(), $("#autoLoadMore").prop("checked", !0)), chrome.tabs.sendMessage(i.id, {
        action: "collectSourceRecords"
    }, function(e) {
        e && e.error ? p("Đã xảy ra lỗi trong phiên insight!", "noResponseErr", !0) : e.sourceId == s.sourceId && (e.failedToProcess ? (p("Không thể xử lý dataset trên máy chủ. EcomPulse sẽ hiển thị dữ liệu nguồn để bạn tiếp tục phân tích.", "error", !1), s.failedToProcess = !0, s.processingError = e.processingError) : ($("#error").hide(), s.failedToProcess = !1), s.pages || s.config.autoLoadMoreChecked || $("#mapPagination").show(), s.pages || (s.paginationSelector = k(), s.paginationSelector && chrome.tabs.sendMessage(i.id, {
            action: "markPaginationTarget",
            selector: s.paginationSelector
        }, function(e) {
            e.error || $("#startCollection").show()
        })), $("#wait").hide(), $("#content").show(), $("#refresh").show(), p("Dataset review đã sẵn sàng. Xuất dữ liệu hoặc map luồng trang tiếp theo để mở rộng mẫu market insight.", "instructions"), s.data = e.data, s.averageRating = "averageRating" in e ? e.averageRating : s.averageRating, s.pages = 1, s.lastRows = e.data.length, s.sourceSelector = e.sourceSelector, s.goodClasses = e.goodClasses, s.workingTime = 0, q(), $(".download-button").show(), v(), $("#csv").off("click").click(function() {
            console.log("Exporting EcomPulse CSV dataset..."), r(b), P({
                download: !0
            });
            let e = w(s.data);
            e.data.forEach((t, n) => {
                t.forEach((t, o) => {
                    Array.isArray(t) && (e.data[n][o] = Papa.unparse([t], {
                        quotes: !0,
                        escapeChar: '"'
                    }))
                })
            }), saveAs(new Blob([Papa.unparse(e, {
                quotes: !0,
                escapeChar: '"'
            })], {
                type: "application/octet-stream"
            }), n + ".csv")
        }), $("#xlsx").off("click").click(function() {
            r(b), P({
                download: !0
            }), saveAs(new Blob([m(o(w(s.data), i.url.substring(0, 100)))], {
                type: "application/octet-stream"
            }), n + ".xlsx")
        }), $("#copy").off("click").click(function() {
            r(b), P({
                download: !0
            }), E(Papa.unparse(w(s.data), {
                delimiter: "\t"
            }))
        }))
    })
}

function N(e) {
    var t = new URL(e).hostname.split(".");
    return t[0].indexOf("www") > -1 ? t[1] : t[0]
}

function E(e) {
    var t = function(t) {
        t.preventDefault(), t.clipboardData ? t.clipboardData.setData("text/plain", e) : window.clipboardData && window.clipboardData.setData("Text", e)
    };
    window.addEventListener("copy", t), document.execCommand("copy"), window.removeEventListener("copy", t)
}

function R() {
    chrome.tabs.sendMessage(i.id, {
        action: "detectDataSources",
        sourceProfiles: l,
        options: {
            shopeeCommentScoping: isShopeeCommentScopingEnabled()
        }
    }, function(e) {
        if (!e && isShopeeHostname(N(i.url)) && isShopeeCommentScopingEnabled()) return;
        x(e, !0)
    })
}

function refreshAll() {
    r(() => a.fireEvent("refresh_insight_session", {
        url: s.startingUrl || i.url
    }));
    try {
        L();
    } catch (e) {}
    $("#wordChart").remove();
    $("#analysisPanel").empty();
    $("#commentSummary").hide().empty();
    $("#hot").empty();
    p("", "error");
    p("", "inputError");
    p("", "finished");
    p("", "previewLimit");
    p("", "instructions");
    $("#content").hide();
    $("#wait").show();
    $("#waitHeader").show().text("Đang phân tích tín hiệu trên trang...");
    i.reloaded = !1;
    s.gettingNext = !1;
    s.collecting = !1;
    s.data = [];
    s.pages = 0;
    s.lastRows = 0;
    s.previewLength = 0;
    s.averageRating = null;
    s.failedToProcess = !1;
    s.processingError = null;

    chrome.tabs.reload(i.id, {
        bypassCache: !0
    }, function() {});
    chrome.tabs.onUpdated.addListener(function e(t, n) {
        "complete" === n.status && t === i.id && (chrome.tabs.onUpdated.removeListener(e), R())
    })
}

function C() {
    return $("#autoLoadMore").is(":checked")
}

function D(e) {
    s.data = s.data.concat(e);
    var t = new Set;
    s.data.forEach(e => t.add(JSON.stringify(e))), s.data = Array.from(t, e => JSON.parse(e))
}

function T() {
    s.gettingNext = !1, s.collecting = !0, $("#startCollection").hide(), $("#stopCollection").show(), p("", "error"), p('EcomPulse đang mở rộng mẫu review. Nhấn "Dừng phiên phân tích" khi dataset đã đủ.', "instructions"), C() && $("#autoLoadMoreElement").hide();
    var t = new Date;
    ! function n() {
        const o = function(e) {
            let t = {
                action: "scrollDown",
                selector: s.sourceSelector
            };
            chrome.tabs.sendMessage(i.id, t, function(t) {
                if (t && t.error) return p("", "instructions"), p(t.error, t.errorId || "error", !0);
                $("#changeDataSource").hide(), e()
            })
        };
        var r = function(e) {
            chrome.tabs.sendMessage(i.id, {
                action: "advancePagination",
                selector: s.paginationSelector
            }, function(t) {
                if (t && t.error) return p("", "instructions"), p(t.error, t.errorId, !0);
                $("#changeDataSource").hide(), e()
            })
        };
        C() && (r = o), e(r, function() {
            chrome.tabs.sendMessage(i.id, {
                action: "collectSourceRecords",
                selector: s.sourceSelector
            }, function(e) {
                if (e) {
                    if (e.error) return p("", "instructions"), p(e.error, e.errorId || "error", !0);
                    e.failedToProcess ? (p("Không thể xử lý dataset. EcomPulse sẽ hiển thị dữ liệu nguồn để bạn tiếp tục phân tích.", "error", !1), s.failedToProcess = !0, s.processingError = e.processingError) : ($("#error").hide(), s.failedToProcess = !1), s.averageRating = "averageRating" in e ? e.averageRating : s.averageRating, s.lastRows = e.data.length, s.pages++, s.workingTime += new Date - t, t = new Date, D(e.data), q(), s.previewLength < c ? v() : p("Bản xem trước giới hạn 1000 tín hiệu. Hãy export dataset để phân tích đầy đủ.", "previewLimit"), s.collecting && n()
                }
            })
        }, i.id, s.config.maxWait, 100, s.config.collectionDelay, function(e) {
            chrome.tabs.sendMessage(i.id, {}, function(t) {
                e(void 0 !== t)
            })
        })
    }()
}

function I() {
    $("#stopCollection").click(L), $("#collectionDelay").bind("propertychange change click keyup input paste", function() {
        var e = $(this).val();
        if (isNaN(e) || e < 0 || parseInt(1e3 * e) >= s.config.maxWait) return p("Giá trị thời gian chờ tối thiểu không hợp lệ", "inputError");
        p("", "inputError"), s.config.collectionDelay = parseInt(1e3 * e), S()
    }), $("#maxWait").bind("propertychange change click keyup input paste", function() {
        var e = $(this).val();
        if (isNaN(e) || parseInt(1e3 * e) <= s.config.collectionDelay) return p("Giá trị thời gian chờ tối đa không hợp lệ", "inputError");
        p("", "inputError"), s.config.maxWait = parseInt(1e3 * e), S()
    }), $("#resetColumns").click(function() {
        s.config.deletedFields = {}, S(), $("#resetColumns").hide(), v()
    }), $("#autoLoadMore").click(function(e) {
        s.config.autoLoadMoreChecked ? (s.config.autoLoadMoreChecked = !1, $("#mapPagination").show(), k() ? $("#startCollection").show() : $("#startCollection").hide()) : (s.config.autoLoadMoreChecked = !0, $("#mapPagination").hide(), $("#startCollection").show()), S()
    });

    var t = null;
    try {
        t = new URL(i.url).hostname
    } catch (e) {}
    isShopeeHostname(t) || $("#shopeeCommentScopingElement").hide();
    var n = $("#enableShopeeCommentScoping");
    n.length && (n.prop("checked", isShopeeCommentScopingEnabled()), n.off("change").on("change", function() {
        localStorage.setItem(SHOPEE_COMMENT_SCOPING_KEY, $(this).is(":checked") ? "true" : "false"), isShopeeHostname(t) && resetPreviewStateAndRedetect()
    }))
}

function L(e = null) {
    s.collecting = !1, console.log("EcomPulse insight collection stopped."), $("#startCollection").show(), $("#stopCollection").hide(), p("Phiên phân tích đã dừng. Bạn có thể export dataset hoặc tiếp tục mở rộng mẫu review.", "instructions")
}

function O() {
    $("#pleaseRate").show(), $("#rateLater").show().click(function() {
        P({
            rate: "later"
        }), $("#pleaseRate").hide(), r(() => a.fireEvent("ui_click", {
            button: "Đánh giá sau"
        }))
    }), $("#rate").show().click(function() {
        P({
            rate: "now"
        }), $("#pleaseRate").hide(), r(() => a.fireEvent("ui_click", {
            button: "Đánh giá ngay"
        }))
    })
}

function P(e) {
    var t = JSON.parse(localStorage.getItem("ecompulse:usageStats")) || {
        pages: 0,
        rows: 0,
        downloads: 0,
        tabs: 0,
        lastRateRequest: null,
        lastDownloads: 0,
        lastRows: 0,
        rated: !1
    };
    e.download ? t.downloads++ : e.rate ? ("later" == e.rate && (t.lastRateRequest = (new Date).getTime(), t.lastDownloads = t.downloads, t.lastRows = t.rows), "now" == e.rate && (t.rated = !0)) : (1 == s.pages && t.tabs++, t.pages++, t.rows += s.lastRows), !t.rated && (new Date).getTime() - t.lastRateRequest > 52704e5 && t.downloads - t.lastDownloads > 9 && t.rows - t.lastRows > 999 && O(), localStorage.setItem("ecompulse:usageStats", JSON.stringify(t))
}

function renderStats() {
    if (!s || typeof s.pages === "undefined") return;
    var rows = s.data && s.data.length ? s.data.length : 0;
    var lastRows = s.lastRows || 0;
    var workingTime = s.workingTime || 0;
    $("#stats").empty().append($("<div>", {
        text: (currentLang === "en" ? "Pages analyzed: " : "Số trang đã phân tích: ") + s.pages
    })).append($("<div>", {
        text: (currentLang === "en" ? "Signals collected: " : "Tín hiệu đã thu thập: ") + rows
    })).append($("<div>", {
        text: (currentLang === "en" ? "Signals on latest page: " : "Tín hiệu ở trang gần nhất: ") + lastRows
    })).append($("<div>", {
        text: (currentLang === "en" ? "Runtime: " : "Thời gian chạy: ") + parseInt(workingTime / 1e3) + " " + tr("seconds")
    }))
}

function q() {
    renderStats(), P({})
}
async function j(e = !1) {
    var t = s.sourceSelector.replace(".ecompulse-source-selected", ""),
        n = [];
    s.goodClasses.map(e => e.split(" ").map(e => "." + e).join("")).forEach(e => {
        (e = e.replace(/.ecompulse-record-highlight/g, "")).length && n.push(t + " " + e + ":not(:empty)")
    }), n.length || n.push(t + " > *:not(:empty)");
    var o = n.join(","),
        r = [];
    let a = s.names;
    for (var i of (e && (a = a.concat(Object.keys(s.config.deletedFields))), a)) {
        var c = s.namePaths[i];
        let e = {
            target: "text"
        };
        e.field_id = i, e.param = "", s.config.headers[i] && (e.field_id = s.config.headers[i]);
        let t = [];
        for (var l of c) {
            let n = "";
            try {
                console.log("Resolving EcomPulse field selector..."), n = await U(o, l)
            } catch (e) {
                console.log(e)
            }
            console.log("EcomPulse field selector resolved:", n), t.push(n), (l = l.split(" ")).filter(e => "href" == e).length && (e.target = "prop", e.param = "href"), l.filter(e => "src" == e).length && (e.target = "prop", e.param = "src")
        }
        e.selector = t.join(","), r.push(e)
    }
    return [o, r]
}

function U(e, t) {
    return new Promise((n, o) => {
        chrome.tabs.sendMessage(i.id, {
            action: "resolveFieldSelector",
            sourceRowSelector: e,
            path: t
        }, function(e) {
            e ? n(e.selector) : o(new Error("Không thể xác định trường dữ liệu!"))
        })
    })
}
bindLanguageToggle(), d(), $("#changeDataSource").click(function() {
    $("#hot").empty(), chrome.tabs.sendMessage(i.id, {
        action: "selectNextDataSource"
    }, x)
}), $("#refresh").click(function() {
    refreshAll()
}), $("#mapPagination").click(function() {
	    p("Chọn nút hoặc liên kết mở trang review tiếp theo.", "instructions"), s.gettingNext = !0,
        function e() {
            chrome.tabs.sendMessage(i.id, {
                action: "pickPaginationTarget"
            }, function(t) {
                s.collecting || (s.gettingNext && e(), t.selector && ($("#startCollection").show(), p("Đã map luồng trang tiếp theo. Nhấn bắt đầu phân tích để mở rộng dataset review hoặc chọn lại nếu target chưa đúng.", "instructions"), s.paginationSelector = t.selector, localStorage.setItem("ecompulse:paginationSelector:" + s.hostName, t.selector)))
            })
        }()
}), $("#startCollection").click(T);
