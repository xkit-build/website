// What the page says about xkit itself: its version, its commit and where things are. The docs are pages
// of this site, see src/data/docs.ts, everything else is on GitHub.
import { xkitVersion, docCommit, docHref } from "../lib/docs";
import { HOME } from "../lib/paths";

export const REPOSITORY = "https://github.com/xkit-build/xkit";

/** The version of xkit on main, from its Cargo.toml as npm run docs fetched it */
export const VERSION = xkitVersion();

/** The commit of xkit on main the site was built from, short like git shows it */
export const COMMIT = docCommit("build").slice(0, 7);

/**
 * The commit of xkit the outputs of the terminal and the quickstart were taken from: they are real
 * captures, take them again and set this when the output of xkit changes
 */
export const OUTPUTS_COMMIT = "e717afb";

export const LINKS = {
    docs: docHref("", HOME),
    github: REPOSITORY,
    // TODO: xkit has no changelog and no release yet, the history of main stands in for one
    changelog: `${REPOSITORY}/commits/main`,
    plugins: docHref("official-plugins", HOME),
    writingPlugins: docHref("writing-plugins", HOME),
    goPlugin: docHref("go", HOME),
    /** the build script of the Go plugin itself */
    goPluginScript: "https://github.com/xkit-build/plugins/blob/main/go/plugin.build",
    language: docHref("language", HOME),
    commands: docHref("commands", HOME),
    license: `${REPOSITORY}/blob/main/LICENSE`,
} as const;

/**
 * The two lines of the installation in the README, for macOS on Apple silicon.
 * TODO: xkit has published no release yet, the download only works after the first one
 */
export const INSTALL_COMMAND =
    "curl -L https://github.com/xkit-build/xkit/releases/latest/download/xkit-aarch64-apple-darwin.tar.gz | tar xz && mv xkit-aarch64-apple-darwin/xkit ~/.local/bin/";

/** The README's table of archives, for every other system */
export const INSTALL_OTHER_SYSTEMS = `${docHref("", HOME)}#installation`;
