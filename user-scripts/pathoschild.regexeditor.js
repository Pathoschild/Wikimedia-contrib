/*


This regex editor lets the user define any number of arbitrary search & replace patterns using regex,
apply them sequentially to a textbox, and save them as sessions in local browser storage. This script
is bundled into TemplateScript.

For more information, see <https://github.com/Pathoschild/Wikimedia-contrib#readme>.


*/
/* global $, mw, pathoschild, RegexColorizer */
/* jshint esversion: 6, eqeqeq: true, latedef: true, nocomma: true, undef: true */
window.pathoschild = window.pathoschild || {}; // use window for ResourceLoader compatibility
(() => {
    "use strict";

    /**
     * Singleton that lets the user define custom regular expressions using a dynamic form and execute them against the text.
     * @author Pathoschild
     * @class
     * @param {object} config Configuration settings primarily intended for usage outside MediaWiki.
     * @property {string} version The unique version number for debug purposes.
    */
    pathoschild.RegexEditor = function(config) {
        const self = {};


        /*********
        ** Objects
        *********/
        /**
         * The regex editor is primarily meant as a TemplateScript script, but it can be run
         * directly on Toolforge as a standalone script. This object replicates the TemplateScript
         * interface for the Toolforge page, so the regex tool has a consistent interface to code
         * against.
         */
        const TemplateScriptShim = $target => {
            const context = {};

            /**
             * Get the value of the target element.
             */
            context.get = () => $target.val();

            /**
             * Set the value of the target element.
             * @param {string} text The text to set.
             */
            context.set = text => {
                $target.val(text);
            };

            return context;
        };



        /*********
        ** Fields
        *********/
        self.version = "0.16.0";
        self.strings = {
            // main UI
            header: "Regex editor",                       // the header text shown in the form
            instructions: 'Enter any number of regular expressions to execute. The search pattern can be like "{code|text=search pattern}" or "{code|text=/pattern/modifiers}", and the replace pattern can contain reference groups like "{code|text=$1}" (see {helplink|text=tutorial|title=JavaScript regex tutorial|url=https://www.regular-expressions.info/javascript.html}).',
            search: "Search",                             // the search input label
            replace: "Replace",                           // the replace input label
            closeEditor: "Close the regex editor",        // tooltip shown for the close-editor icon

            // action buttons
            addPatterns: "add patterns",                  // button text
            addPatternsTooltip: "Add search & replace boxes", // button tooltip
            removePatternsTooltip: "Remove these search & replace boxes", // button tooltip
            apply: "apply",                               // button text
            applyTooltip: "Perform the above patterns",   // button tooltip
            undo: "undo the last apply",                  // button text
            undoTooltip: "Undo the last apply",           // button tooltip
            save: "save",                                 // button text
            saveTooltip: "Save this session for later use", // button tooltip
            load: "load",                                 // dropdown button text
            loadTooltip: "Load a saved session",          // dropdown button tooltip

            // session management
            nameSession: "Enter a name for this session", // the prompt shown when saving the session
            overwriteSession: 'Replace the existing session "{name}"?', // confirmation shown when saving a session whose name is already used, where {name} is replaced with the session name
            loadSession: 'Load session "{name}"',         // tooltip shown for a saved session, where {name} is replaced with the session name
            deleteSession: 'Delete session "{name}"',     // tooltip shown for the delete icon on a saved session, where {name} is replaced with the session name
            moveSession: 'Move session "{name}" (drag or press up/down)', // tooltip on session move handles, where {name} is replaced with the session name
            sessionMoved: "Moved to position {position} of {total}" // screen reader message after moving a session, where {position} and {total} are replaced with their numbers
        };
        const state = {
            undoText: null,      // the original text before the last patterns were applied
            $target: null,       // the DOM elements before which to insert the regex editor UI
            editor: null,        // the TemplateScript editor
            lastPatternId: 0,    // the ID of the last pair of search & replace boxes added
            initialisation: null // a promise completed when initialisation is done
        };
        self.config = $.extend(
            {
                /**
                 * Whether the regex editor is always visible. If true, closing the editor will reset it instead.
                 */
                alwaysVisible: false,

                /**
                 * Add the regex editor UI to the page.
                 * @param {jQuery} $container The regex editor UI to add.
                 * @returns Returns true if the UI was added, or false to insert it before the textbox.
                 */
                appendToPage: $container => false
            },
            config
        );

        /*********
        ** Private methods
        *********/
        /**
         * Construct a DOM element.
         * @param {string} tag The name of the DOM element to construct.
         * @param {object} attr (optional) The attributes to set on the DOM element.
         */
        const _make = (tag, attr) => {
            // Convert the tag to jQuery creation syntax. Using document.createElement would be cleaner,
            // but the jQuery attr argument only works for elements created this way.
            return $(`<${tag}></${tag}>`, attr);
        };

        /**
         * Load the scripts required by the regex editor.
         * @returns A promise completed when the dependencies have been loaded.
         */
        const _initialise = () => {
            // already initialising or initialised
            if (state.initialisation)
                return state.initialisation;

            // apply localisation
            if (pathoschild.i18n && pathoschild.i18n.regexeditor)
                $.extend(self.strings, pathoschild.i18n.regexeditor);

            // add CSS
            mw.loader.load("https://tools-static.wmflabs.org/meta/scripts/pathoschild.regexeditor.css", "text/css");
            mw.loader.load("https://tools-static.wmflabs.org/meta/scripts/dependencies/regex-colorizer.css", "text/css");

            // load dependencies
            return state.initialisation = $.when(
                $.ajax("https://tools-static.wmflabs.org/meta/scripts/pathoschild.util.js", { dataType: "script", crossDomain: true, cached: true }),
                $.ajax("https://tools-static.wmflabs.org/meta/scripts/dependencies/regex-colorizer.js", { dataType: "script", crossDomain: true, cached: true })
            );
        };

        /**
         * Add a pair of regular expression input boxes to the regex editor.
         * @param {string|RegExp} search The search text to preload (if any).
         * @param {string} replace The replace text to preload (if any).
         */
        const _addInputs = (search, replace) => {
            const id = ++state.lastPatternId;

            // stringify regex
            if (search && search instanceof RegExp)
                search = search.toString();

            // create layout
            let $searchContainer, $search, $preview;
            _make("li", {
                "class": "re-pattern",
                append: [
                    // search
                    _make("label", { "for": `re-search-${id}`, text: `${self.strings.search}:` }),
                    $searchContainer = _make("div", {
                        "class": "re-syntax-highlighted",
                        append: [
                            $preview = _make("pre", {
                                "class": "preview regex",
                                text: search
                            }),
                            $search = _make("textarea", {
                                name: `re-search-${id}`,
                                tabindex: id * 100,
                                "class": "search",
                                text: search
                            })
                        ]
                    }),

                    // replace
                    _make("br"),
                    _make("label", { "for": `re-replace-${id}`, text: `${self.strings.replace}:` }),
                    _make("textarea", {
                        "class": "replace",
                        text: replace,
                        contenteditable: true,
                        name: `re-replace-${id}`,
                        tabindex: id * 100 + 1
                    }),

                    // remove button
                    _make("button", {
                        "class": "re-pattern-remove",
                        text: "x",
                        title: self.strings.removePatternsTooltip,
                        "aria-label": self.strings.removePatternsTooltip,
                        tabindex: id * 100 + 2,
                        click: e => { _removeInputs($(e.currentTarget).closest(".re-pattern")); }
                    })
                ],
                appendTo: "#regex-editor ol:first"
            });

            // add search formatting
            const updateFormatting = () => {
                // update syntax highlighting
                const formatted = RegexColorizer.colorizePattern($search.val())
                    + "&nbsp;"; // height:auto is calculated incorrectly if the last line is blank
                $preview.html(formatted);

                // resize search to fit contents
                const previewHeight = $preview.height();
                $searchContainer.height(previewHeight);
                $search.height(previewHeight);
            };
            $search.on("keyup", updateFormatting);

            // format initial text
            updateFormatting();
        };

        /**
         * Remove a pair of regular expression input boxes from the regex editor.
         * @param {jQuery} $pattern The pattern element to remove.
         */
        const _removeInputs = $pattern => {
            const index = $pattern.index();
            $pattern.remove();

            // always keep at least one pair
            if (!$(".re-pattern").length)
                _addInputs();

            // focus the pair that took its place
            const $patterns = $(".re-pattern");
            $patterns.eq(Math.min(index, $patterns.length - 1)).find(".search").trigger("focus");
        };

        /**
         * Get the regular expression patterns defined by the user.
         */
        const _getPatterns = () => {
            const patterns = [];
            $(".re-pattern").each((i, item) => {
                // extract input
                const $item = $(item);
                const pattern = {
                    "input": $item.find(".search").val(),
                    "replace": $item.find(".replace").val()
                };

                // parse search expression
                if (!pattern.input.match(/^\s*\/[\s\S]*\/[a-z]*\s*$/i))
                    pattern.search = new RegExp(pattern.input);
                else {
                    const search = pattern.input.replace(/^\s*\/([\s\S]*)\/[a-z]*\s*$/i, "$1");
                    const modifiers = pattern.input
                        .replace(/^\s*\/[\s\S]*\/([a-z]*)\s*$/, "$1")
                        .replace(/[^gim]/ig, "");
                    pattern.search = new RegExp(search, modifiers);
                }

                // store
                patterns.push(pattern);
            });

            return patterns;
        };

        /**
         * Save the regex editor patterns for later reuse.
         */
        const _saveSession = () => {
            // get session name
            const sessionName = prompt(`${self.strings.nameSession}:`, "");
            if (!sessionName)
                return;

            // confirm overwrite
            const sessions = pathoschild.util.storage.Read("tsre-sessions") || [];
            const exists = sessions.includes(sessionName);
            if (exists && !confirm(self.strings.overwriteSession.replace(/\{name\}/g, () => sessionName)))
                return;

            // save patterns
            const patterns = _getPatterns();
            if (!exists) {
                sessions.push(sessionName);
                pathoschild.util.storage.Write("tsre-sessions", sessions);
            }
            pathoschild.util.storage.Write(`tsre-sessions.${sessionName}`, patterns);

            // update list
            _populateSessionList();
        };

        /**
         * Load a previously saved set of patterns.
         * @param {string} sessionName The unique name of the session to load.
         */
        const _loadSession = sessionName => {
            const patterns = pathoschild.util.storage.Read(`tsre-sessions.${sessionName}`);
            self.reset(patterns);
        };

        /**
         * Delete a previously saved set of patterns.
         * @param {string} sessionName The unique name of the session to delete.
         */
        const _deleteSession = sessionName => {
            const sessions = (pathoschild.util.storage.Read("tsre-sessions") || [])
                .filter(name => name !== sessionName);

            pathoschild.util.storage.Write("tsre-sessions", sessions);
            pathoschild.util.storage.Delete(`tsre-sessions.${sessionName}`);

            _populateSessionList();

            const focusOn = sessions.length
                ? "#re-sessions summary"
                : "#regex-editor .re-save"; // dropdown is hidden when empty
            $(focusOn).trigger("focus");
        };

        /**
         * Swap a session with the one above or below it in the list, if any.
         * @param {jQuery} $session The session element to move.
         * @param {boolean} moveUp Whether to move the session up (true) or down (false).
         */
        const _moveSession = ($session, moveUp) => {
            // move the other session, since detaching this one would lose focus and pointer capture
            if (moveUp)
                $session.prev().insertAfter($session);
            else
                $session.next().insertBefore($session);
        };

        /**
         * Save the session list after a session is reordered, and announce the change for screen readers.
         * @param {jQuery} $session The session element that was moved.
         */
        const _saveSessionOrder = $session => {
            // get new order
            const saved = pathoschild.util.storage.Read("tsre-sessions") || [];
            const $sessions = $session.parent().children();
            const shown = $sessions
                .map((i, item) => $(item).data("name"))
                .get();
            const sessions = shown
                .filter(name => saved.includes(name))
                .concat(saved.filter(name => !shown.includes(name)));

            // save order
            pathoschild.util.storage.Write("tsre-sessions", sessions);

            // announce for screen readers
            $("#re-sessions .re-session-status").text(
                self.strings.sessionMoved
                    .replace("{position}", $session.index() + 1)
                    .replace("{total}", $sessions.length)
            );
        };

        /**
         * Create the move handle used to reorder a session by dragging it or pressing the arrow keys.
         * @param {string} sessionName The unique name of the session.
         */
        const _createSessionHandle = sessionName => {
            const label = self.strings.moveSession.replace(/\{name\}/g, () => sessionName);
            let $dragging = null;
            let startIndex;

            const getMiddle = $element => {
                const bounds = $element[0].getBoundingClientRect();
                return (bounds.top + bounds.bottom) / 2;
            };

            const stopDragging = () => {
                if (!$dragging)
                    return;

                $dragging.removeClass("re-session-dragging");
                if ($dragging.index() !== startIndex)
                    _saveSessionOrder($dragging);
                $dragging = null;
            };

            return _make("button", {
                "class": "re-session-move",
                text: "⋮⋮",
                title: label,
                "aria-label": label,
                on: {
                    click: () => false,
                    pointerdown: e => {
                        if (e.button !== 0)
                            return;

                        e.currentTarget.setPointerCapture(e.originalEvent.pointerId);
                        $dragging = $(e.currentTarget).closest(".re-session").addClass("re-session-dragging");
                        startIndex = $dragging.index();
                    },
                    pointermove: e => {
                        if (!$dragging)
                            return;

                        const y = e.originalEvent.clientY;
                        while ($dragging.prev().length && y < getMiddle($dragging.prev()))
                            _moveSession($dragging, true);
                        while ($dragging.next().length && y > getMiddle($dragging.next()))
                            _moveSession($dragging, false);
                    },
                    pointerup: stopDragging,
                    pointercancel: stopDragging,
                    keydown: e => {
                        if (e.key !== "ArrowUp" && e.key !== "ArrowDown")
                            return;

                        e.preventDefault(); // don't scroll page

                        const $session = $(e.currentTarget).closest(".re-session");
                        const oldIndex = $session.index();
                        _moveSession($session, e.key === "ArrowUp");

                        if ($session.index() !== oldIndex)
                            _saveSessionOrder($session);
                    }
                }
            });
        };

        /**
         * Populate the list of sessions.
         */
        const _populateSessionList = () => {
            const sessions = pathoschild.util.storage.Read("tsre-sessions") || [];
            const parent = $("#re-sessions");
            const container = parent.find("ul");

            parent.toggle(sessions.length > 0);
            container.empty();
            parent.find(".re-session-status").empty(); // clear outdated message

            for (const session of sessions) {
                // build layout
                _make("li", {
                    "class": "re-session",
                    data: { name: session },
                    append: [
                        // reorder handle
                        _createSessionHandle(session),

                        // apply link
                        _make("button", {
                            "class": "re-session-apply",
                            text: session,
                            title: self.strings.loadSession.replace(/\{name\}/g, () => session),
                            click: () => { _loadSession(session); return false; }
                        }),

                        // delete link
                        _make("button", {
                            "class": "re-session-delete",
                            text: "x",
                            title: self.strings.deleteSession.replace(/\{name\}/g, () => session),
                            click: () => { _deleteSession(session); return false; }
                        })
                    ],
                    appendTo: container
                });
            }
        };

        /*********
        ** Public methods
        *********/
        /**
         * Construct the regex editor and add it to the page.
         * @param {jQuery} $target The DOM elements before which to insert the regex editor UI.
         * @param {object} editor The TemplateScript editor (if available).
         * @param {object[]} patterns The patterns with which to reinitialise the form.
         */
        self.create = ($target, editor, patterns) => {
            _initialise().then(() => {
                // initialize state
                state.$target = $target;
                state.editor = editor || TemplateScriptShim($target);
                let $container = $("#regex-editor");
                if ($container.length)
                    return; // already loaded

                // build form
                $container = _make("div", {
                    id: "regex-editor",
                    append: [
                        // header
                        _make("h3", { text: self.strings.header }),
                        self.createInstructions(_make("p")),

                        // form
                        _make("form", {
                            submit: () => false, // suppress default submit behaviour
                            append: [
                                // input list
                                _make("ol"),

                                // exit button
                                _make("button", {
                                    "class": "re-close",
                                    title: self.strings.closeEditor,
                                    click: () => {
                                        if (self.config.alwaysVisible)
                                            self.reset();
                                        else
                                            self.remove();
                                        return false;
                                    }
                                }),

                                // field buttons
                                _make("div", {
                                    "class": "re-buttons",
                                    append: [
                                        // add button
                                        _make("button", {
                                            "class": "re-add",
                                            text: self.strings.addPatterns,
                                            title: self.strings.addPatternsTooltip,
                                            click: () => { _addInputs(); }
                                        }),

                                        // execute button
                                        _make("button", {
                                            "class": "re-execute",
                                            text: self.strings.apply,
                                            title: self.strings.applyTooltip,
                                            click: self.execute
                                        }),

                                        // undo button
                                        _make("button", {
                                            "class": "re-undo",
                                            text: self.strings.undo,
                                            title: self.strings.undoTooltip,
                                            click: self.undo
                                        }).hide(),

                                        // save button
                                        _make("button", {
                                            "class": "re-save",
                                            text: self.strings.save,
                                            title: self.strings.saveTooltip,
                                            click: _saveSession
                                        }),

                                        // session dropdown
                                        _make("details", {
                                            id: "re-sessions",
                                            append: [
                                                _make("summary", { text: self.strings.load, title: self.strings.loadTooltip }),
                                                _make("ul"),
                                                _make("span", { "class": "re-session-status", "aria-live": "polite" })
                                            ],
                                            keydown: e => {
                                                const dropdown = e.currentTarget;
                                                if (e.key === "Escape" && dropdown.open) {
                                                    dropdown.open = false;
                                                    $(dropdown).find("summary").trigger("focus");
                                                }
                                            }
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                });

                if (!config.appendToPage || !config.appendToPage($container))
                    $container.insertBefore(state.$target);

                // add input boxes
                if (patterns) {
                    for (const pattern of patterns)
                        _addInputs(pattern.input, pattern.replace);
                }
                else
                    _addInputs();

                // add sessions
                _populateSessionList();
                $(document).on("click.re-sessions", e => {
                    if (!$(e.target).closest("#re-sessions").length)
                        $("#re-sessions").prop("open", false);
                });
                if (!pathoschild.util.storage.IsAvailable())
                    $("#regex-editor").find(".re-save, #re-sessions").hide();
            });
        };

        /**
         * Populate a container with the regex tool instructions.
         * @param {jQuery} $container The element to populate.
         */
        self.createInstructions = $container => {
            // create instructions
            $container
                .attr("class", "re-instructions")
                .empty()
                .text(self.strings.instructions);

            // inject form elements
            $container.html($container.html()
                .replace(/\{code\|text=(.+?)\}/g, "<code>$1</code>")
                .replace(/\{helplink\|text=(.+?)\|title=(.+)?\|url=(.+)?\}/g, (match, text, title, url) => {
                    const link = _make("a")
                        .text(text || "")
                        .attr({ title: title, "class": "external text", href: url, target: "_blank" });
                    return _make("div").append(link).html();
                })
            );

            return $container;
        };

        /**
         * Reset the regex editor.
         * @param {object[]} patterns The patterns with which to reinitialise the form.
         */
        self.reset = patterns => {
            self.remove();
            self.create(state.$target, state.editor, patterns);
        };

        /**
         * Apply the defined regular expressions to the text.
         */
        self.execute = () => {
            // enable undo
            const oldText = state.editor.get();

            // apply patterns
            let newText = oldText;
            const patterns = _getPatterns();
            for (const pattern of patterns)
                newText = newText.replace(pattern.search, pattern.replace);

            // update UI
            if (newText !== oldText) {
                state.editor.set(newText);
                state.undoText = oldText;
                $(".re-undo").show();
            }
        };

        /**
         * Revert the text to its state before the regular expressions were last applied.
         */
        self.undo = () => {
            if (state.undoText === null || state.editor.get() === state.undoText)
                return;

            state.editor.set(state.undoText);
            state.undoText = null;
            $(".re-undo").hide();
        };

        /**
         * Remove the regex editor.
         */
        self.remove = () => {
            $("#regex-editor").remove();
            $(document).off("click.re-sessions");
        };


        /*****
        ** 0.9 compatibility
        *****/
        self.Create = self.create;
        self.Remove = self.remove;

        return self;
    };
})();
