/**
 * Lists how noteheads are rendered on standard notation staves.
 * @public
 */
export enum NoteHeadScheme {
    /**
     * Standard noteheads from the music font.
     */
    Normal = 0,
    /**
     * Display the English pitch name (with accidental) inside each notehead.
     * The note is still placed at its standard staff position; the accidental
     * glyph that would normally appear in front of the note is suppressed.
     */
    PitchNames = 1
}
