# Local photo albums
Run npm run local after a restart. Open http://127.0.0.1:5188 for the manager and http://127.0.0.1:5173 for the game. Use these exact numeric addresses. Keep both services running.

Place files or folders under photo-inbox or drop files on the manager. Every three seconds the importer checks for new images. It uses EXIF DateTimeOriginal in camera-local time, never filesystem dates. Exported screenshots often lack this tag. Assign them in Review with the date selector. Click an image for a larger view. Earlier and Later set the saved order. Return an image to Review to take it out of play. Reopen an album in the game to see edits.

Originals remain in the inbox. Back up both photo-inbox and .albums including index.json. Duplicate detection compares exact file bytes. Removing an inbox file does not remove its saved copy. Keep the project local. Neither a draft flag nor a loopback address is an account password.

The game groups 26 story notes by 20 dates. Only the date and assigned photos appear. The map now spans seven areas. Walk to a wooden label and press E or Space. From the porch head up for Cara’s interior, left for Adam’s street, right for Main Street, or south for the park. The path along the upper west lawn leads to the riverside restaurants. Adam’s front door leads to his interior. Street and store positions represent memories rather than precise geography. Edit src/data/maps.ts for pathways and exits and src/data/memories.ts for album objects.

For invitation releases, only the selected photo derivatives, in-game captions and cover are encrypted for the web build. The local photo managers and their source files are not served by Pages. See the main README for the release steps.
