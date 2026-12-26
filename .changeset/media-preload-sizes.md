---
"@mystudio/ui": minor
---

Improve `Media`:

- `priority` now preloads the cover image, with the same referrer policy as the image, so apps can drop their own preload. The image no longer has `loading="eager"`.
- Add `sizes` to serve resized copies through Next.js. Without it, the browser still loads the image URL directly.
- Add `unavailableLabel` to translate the message for a missing or failed image. The line below it now shows only the title.
- An image with an empty `title` is decorative and shows no message when it is missing or fails.
- `videoUrl` and `captionsUrl` accept same-origin paths such as `/tour.mp4`. `VideoPlayer` accepts them too.
- Opening or closing the YouTube player keeps keyboard focus on its button.
