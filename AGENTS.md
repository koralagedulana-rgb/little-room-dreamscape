<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep room editing controls in the collapsible drawer on the builder route; the room stage remains independently interactive when the drawer is closed.
- Size the room canvas to the viewport and overlay the editing drawer instead of resizing the stage, so opening controls preserves the room layout.
- Personal frame photos use optional per-item image data in the existing device-local room save; resize uploads in the browser before saving and retain the previous photo if storage fails.
- Keep window artwork in a dedicated SVG component with instance-unique clipping IDs and a bundled outdoor image; preserve the catalog footprint so saved arrangements do not shift.
- Keep music playback in the room-level provider using the official browser-only YouTube iframe API; derive song metadata and indicators from player feedback so closing menus never interrupts music or falsely reports playback.
- Render fairy-light variants through shared artwork with optional per-item color in the existing room save; undefined colors keep a warm default so old arrangements remain compatible.
- Show music video on the monitor by pinning the single fixed-position player over the monitor screen each frame; never move the iframe in the DOM, since moving it reloads playback.
- Keep window-seat artwork in a dedicated SVG component with instance-unique gradient IDs and semantic CSS colors; catalog additions must not insert or reorder default items, preserving saved arrangements.
- Keep additional vine and plant artwork in MorePlantArt with shared botanical CSS tokens and reduced-motion-safe sway; use instance-unique gradients to avoid collisions between catalog previews and placed items.
- Keep bookshelf artwork in BookshelfArt with instance-unique gradient IDs, semantic CSS tokens, and preserved 100x160 catalog footprint so existing placements stay aligned.
- Keep Persian rug artwork in RugArt with instance-unique paint and clipping IDs, semantic CSS tokens, and the preserved 200x36 viewBox so existing placements stay aligned.
