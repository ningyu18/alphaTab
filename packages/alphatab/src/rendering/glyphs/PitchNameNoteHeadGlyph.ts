import { Duration } from '@coderline/alphatab/model/Duration';
import { MusicFontSymbol } from '@coderline/alphatab/model/MusicFontSymbol';
import { ModelUtils } from '@coderline/alphatab/model/ModelUtils';
import type { Note } from '@coderline/alphatab/model/Note';
import { Color } from '@coderline/alphatab/model/Color';
import { EngravingSettings } from '@coderline/alphatab/EngravingSettings';
import { type ICanvas, TextAlign, TextBaseline } from '@coderline/alphatab/platform/ICanvas';
import { NoteHeadGlyphBase } from '@coderline/alphatab/rendering/glyphs/NoteHeadGlyph';
import { AccidentalHelper } from '@coderline/alphatab/rendering/utils/AccidentalHelper';

/**
 * @internal
 * Renders a notehead containing the English pitch name (letter + accidental).
 * Used when `Staff.noteHeadScheme` is set to `PitchNames`.
 *
 * The notehead outline is an ellipse drawn directly on the canvas (filled for
 * filled durations, hollow for half/whole, double-stroked for double-whole).
 * Width grows to fit the letter + accidental composite.
 */
export class PitchNameNoteHeadGlyph extends NoteHeadGlyphBase {
    private static readonly _letters: string[] = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

    private _note: Note;
    private _isGrace: boolean;
    private _letter: string = 'C';
    private _accidental: MusicFontSymbol = MusicFontSymbol.None;
    private _accidentalScale: number = 1;
    private _letterWidth: number = 0;
    private _letterHeight: number = 0;
    private _accidentalWidth: number = 0;

    public constructor(x: number, y: number, note: Note, isGrace: boolean) {
        super(x, y, isGrace, MusicFontSymbol.NoteheadBlack);
        this._note = note;
        this._isGrace = isGrace;
    }

    private _isFilled(): boolean {
        const d = this._note.beat.duration;
        return d !== Duration.Whole && d !== Duration.Half && d !== Duration.DoubleWhole && d !== Duration.QuadrupleWhole;
    }

    public override doLayout(): void {
        const spelling = ModelUtils.resolveSpelling(
            this._note.beat.voice.bar.keySignature,
            AccidentalHelper.getNoteValue(this._note),
            this._note.accidentalMode
        );
        this._letter = PitchNameNoteHeadGlyph._letters[spelling.degree];

        switch (spelling.accidentalOffset) {
            case -2:
                this._accidental = MusicFontSymbol.AccidentalDoubleFlat;
                break;
            case -1:
                this._accidental = MusicFontSymbol.AccidentalFlat;
                break;
            case 1:
                this._accidental = MusicFontSymbol.AccidentalSharp;
                break;
            case 2:
                this._accidental = MusicFontSymbol.AccidentalDoubleSharp;
                break;
            default:
                this._accidental = MusicFontSymbol.None;
                break;
        }

        const res = this.renderer.resources;
        const c = this.renderer.scoreRenderer.canvas!;
        const font = this._isGrace ? res.noteNameGraceFont : res.noteNameFont;
        const prevFont = c.font;
        c.font = font;
        const measured = c.measureText(this._letter);
        c.font = prevFont;
        this._letterWidth = measured.width;
        this._letterHeight = measured.height;

        const baseNoteheadWidth = this.renderer.smuflMetrics.glyphWidths.get(MusicFontSymbol.NoteheadBlack)!;
        const baseNoteheadHeight = this.renderer.smuflMetrics.glyphHeights.get(MusicFontSymbol.NoteheadBlack)!;
        const graceScale = this._isGrace ? EngravingSettings.GraceScale : 1;

        const headHeight = baseNoteheadHeight * graceScale;
        // keep the letter proportional to the notehead height
        this._accidentalScale = (headHeight / baseNoteheadHeight) * 0.6;

        if (this._accidental !== MusicFontSymbol.None) {
            this._accidentalWidth =
                this.renderer.smuflMetrics.glyphWidths.get(this._accidental)! * this._accidentalScale;
        } else {
            this._accidentalWidth = 0;
        }

        const padding = baseNoteheadWidth * 0.2 * graceScale;
        const contentWidth = this._letterWidth + (this._accidentalWidth > 0 ? this._accidentalWidth + padding * 0.5 : 0);
        const minWidth = baseNoteheadWidth * graceScale;
        this.width = Math.max(contentWidth + padding * 2, minWidth);
        this.height = headHeight;
    }

    public override paint(cx: number, cy: number, canvas: ICanvas): void {
        if (this.width === 0 || this.height === 0) {
            return;
        }

        // Center-on-stem handling: NoteHeadGlyphBase applies this via MusicFontGlyph's centering,
        // which we are not using. Replicate by shifting horizontally when requested.
        const drawX = cx + this.x;
        const drawY = cy + this.y;

        const centerX = drawX + this.width / 2;
        const centerY = drawY;
        const rx = this.width / 2;
        const ry = this.height / 2;

        const originalColor = canvas.color;
        const fillColor = this.colorOverride ?? originalColor;
        const isFilled = this._isFilled();

        // Draw the oval outline / fill
        canvas.beginPath();
        this._ellipse(canvas, centerX, centerY, rx, ry);
        canvas.closePath();
        if (isFilled) {
            canvas.color = fillColor;
            canvas.fill();
        } else {
            // hollow head: stroke the outline, fill with background (transparent white overlay)
            const originalLineWidth = canvas.lineWidth;
            canvas.color = fillColor;
            canvas.lineWidth = Math.max(1, ry * 0.18);
            canvas.stroke();
            canvas.lineWidth = originalLineWidth;
        }

        // For double-whole / quadruple-whole, draw short vertical flanks (engraving convention)
        const d = this._note.beat.duration;
        if (d === Duration.DoubleWhole || d === Duration.QuadrupleWhole) {
            const originalLineWidth = canvas.lineWidth;
            canvas.color = fillColor;
            canvas.lineWidth = Math.max(1, ry * 0.15);
            const flankOffset = rx * 0.1;
            const flankHeight = ry * 1.1;
            canvas.beginPath();
            canvas.moveTo(centerX - rx - flankOffset, centerY - flankHeight);
            canvas.lineTo(centerX - rx - flankOffset, centerY + flankHeight);
            canvas.moveTo(centerX + rx + flankOffset, centerY - flankHeight);
            canvas.lineTo(centerX + rx + flankOffset, centerY + flankHeight);
            canvas.stroke();
            canvas.lineWidth = originalLineWidth;
        }

        // Draw the letter and accidental overlay
        const res = this.renderer.resources;
        const font = this._isGrace ? res.noteNameGraceFont : res.noteNameFont;
        const letterColor = isFilled ? new Color(0xff, 0xff, 0xff, 0xff) : fillColor;

        const accidentalGap = this._accidentalWidth > 0 ? rx * 0.08 : 0;
        const contentWidth = this._letterWidth + (this._accidentalWidth > 0 ? this._accidentalWidth + accidentalGap : 0);
        let contentLeft = centerX - contentWidth / 2;

        const prevFont = canvas.font;
        const prevAlign = canvas.textAlign;
        const prevBaseline = canvas.textBaseline;
        canvas.font = font;
        canvas.textAlign = TextAlign.Left;
        canvas.textBaseline = TextBaseline.Middle;
        canvas.color = letterColor;
        canvas.fillText(this._letter, contentLeft, centerY);
        canvas.font = prevFont;
        canvas.textAlign = prevAlign;
        canvas.textBaseline = prevBaseline;
        contentLeft += this._letterWidth + accidentalGap;

        if (this._accidental !== MusicFontSymbol.None) {
            canvas.color = letterColor;
            // Accidental baseline sits at notehead vertical center; offset by glyph metrics.
            canvas.fillMusicFontSymbol(
                contentLeft,
                centerY + this._letterHeight * 0.25,
                this._accidentalScale,
                this._accidental,
                false
            );
        }

        canvas.color = originalColor;
    }

    private _ellipse(canvas: ICanvas, cx: number, cy: number, rx: number, ry: number): void {
        // Approximate an ellipse with 4 cubic bezier curves.
        const k = 0.5522847498307936; // 4/3 * (sqrt(2) - 1)
        const ox = rx * k;
        const oy = ry * k;

        canvas.moveTo(cx - rx, cy);
        canvas.bezierCurveTo(cx - rx, cy - oy, cx - ox, cy - ry, cx, cy - ry);
        canvas.bezierCurveTo(cx + ox, cy - ry, cx + rx, cy - oy, cx + rx, cy);
        canvas.bezierCurveTo(cx + rx, cy + oy, cx + ox, cy + ry, cx, cy + ry);
        canvas.bezierCurveTo(cx - ox, cy + ry, cx - rx, cy + oy, cx - rx, cy);
    }
}
