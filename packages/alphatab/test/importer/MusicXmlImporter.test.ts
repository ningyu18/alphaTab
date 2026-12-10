import { BendType } from '@coderline/alphatab/model/BendType';
import { Clef } from '@coderline/alphatab/model/Clef';
import { JsonConverter } from '@coderline/alphatab/model/JsonConverter';
import { Ottavia } from '@coderline/alphatab/model/Ottavia';
import { BarNumberDisplay } from '@coderline/alphatab/model/RenderStylesheet';
import type { Score } from '@coderline/alphatab/model/Score';
import { expect } from 'chai';
import { MusicXmlImporterTestHelper } from 'test/importer/MusicXmlImporterTestHelper';

describe('MusicXmlImporterTests', () => {
    it('track-volume', async () => {
        const score: Score = await MusicXmlImporterTestHelper.testReferenceFile(
            'test-data/musicxml3/track-volume-balance.musicxml'
        );

        expect(score.tracks[0].playbackInfo.volume).to.be.equal(16);
        expect(score.tracks[1].playbackInfo.volume).to.be.equal(12);
        expect(score.tracks[2].playbackInfo.volume).to.be.equal(8);
        expect(score.tracks[3].playbackInfo.volume).to.be.equal(4);
        expect(score.tracks[4].playbackInfo.volume).to.be.equal(0);
    });

    it('track-balance', async () => {
        const score: Score = await MusicXmlImporterTestHelper.testReferenceFile(
            'test-data/musicxml3/track-volume-balance.musicxml'
        );

        expect(score.tracks[0].playbackInfo.balance).to.be.equal(0);
        expect(score.tracks[1].playbackInfo.balance).to.be.equal(4);
        expect(score.tracks[2].playbackInfo.balance).to.be.equal(8);
        expect(score.tracks[3].playbackInfo.balance).to.be.equal(12);
        expect(score.tracks[4].playbackInfo.balance).to.be.equal(16);
    });

    it('full-bar-rest', async () => {
        const score: Score = await MusicXmlImporterTestHelper.testReferenceFile(
            'test-data/musicxml3/full-bar-rest.musicxml'
        );

        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].isFullBarRest).to.be.true;
        expect(score.tracks[0].staves[0].bars[1].voices[0].beats[0].isFullBarRest).to.be.true;
        expect(score.tracks[0].staves[0].bars[2].voices[0].beats[0].isFullBarRest).to.be.true;
    });

    it('first-bar-tempo', async () => {
        const score: Score = await MusicXmlImporterTestHelper.testReferenceFile(
            'test-data/musicxml3/first-bar-tempo.musicxml'
        );

        expect(score.tempo).to.be.equal(60);
        expect(score.masterBars[0].tempoAutomations.length).to.equal(1);
        expect(score.masterBars[0].tempoAutomations[0]?.value).to.be.equal(60);
        expect(score.masterBars[1].tempoAutomations.length).to.equal(1);
        expect(score.masterBars[1].tempoAutomations[0].value).to.be.equal(60);
    });
    it('tie-destination', async () => {
        let score: Score = await MusicXmlImporterTestHelper.testReferenceFile(
            'test-data/musicxml3/tie-destination.musicxml'
        );

        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[1].notes[0].isTieOrigin).to.be.true;
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[1].notes[0].tieDestination).to.be.ok;

        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[2].notes[0].isTieDestination).to.be.true;
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[2].notes[0].tieOrigin).to.be.ok;

        score = JsonConverter.jsObjectToScore(JsonConverter.scoreToJsObject(score));

        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[1].notes[0].isTieOrigin).to.be.true;
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[1].notes[0].tieDestination).to.be.ok;

        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[2].notes[0].isTieDestination).to.be.true;
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[2].notes[0].tieOrigin).to.be.ok;
    });
    it('chord-diagram', async () => {
        let score: Score = await MusicXmlImporterTestHelper.testReferenceFile(
            'test-data/musicxml3/chord-diagram.musicxml'
        );

        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord).to.be.ok;
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.name).to.equal('C');
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[0]).to.equal(0);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[1]).to.equal(1);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[2]).to.equal(0);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[3]).to.equal(2);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[4]).to.equal(3);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[5]).to.equal(-1);

        score = JsonConverter.jsObjectToScore(JsonConverter.scoreToJsObject(score));

        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord).to.be.ok;
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.name).to.equal('C');
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[0]).to.equal(0);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[1]).to.equal(1);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[2]).to.equal(0);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[3]).to.equal(2);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[4]).to.equal(3);
        expect(score.tracks[0].staves[0].bars[0].voices[0].beats[0].chord!.strings[5]).to.equal(-1);
    });
    it('compressed', async () => {
        const score: Score = await MusicXmlImporterTestHelper.testReferenceFile('test-data/musicxml3/compressed.mxl');

        expect(score.title).to.equal('Title');
        expect(score.tracks.length).to.equal(1);
        expect(score.masterBars.length).to.equal(1);
    });
    it('bend', async () => {
        const score: Score = await MusicXmlImporterTestHelper.testReferenceFile('test-data/musicxml4/bends.xml');
        let note = score.tracks[0].staves[0].bars[0].voices[0].beats[0].notes[0];
        expect(note.bendType).to.equal(BendType.Bend);
        expect(note.bendPoints!.length).to.equal(2);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(0);
        expect(note.bendPoints![1].offset).to.equal(60);
        expect(note.bendPoints![1].value).to.equal(2);

        note = score.tracks[0].staves[0].bars[0].voices[0].beats[1].notes[0];
        expect(note.bendType).to.equal(BendType.Prebend);
        expect(note.bendPoints!.length).to.equal(2);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(4);
        expect(note.bendPoints![1].offset).to.equal(60);
        expect(note.bendPoints![1].value).to.equal(4);

        note = score.tracks[0].staves[0].bars[0].voices[0].beats[2].notes[0];
        expect(note.bendType).to.equal(BendType.BendRelease);
        expect(note.bendPoints!.length).to.equal(4);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(0);
        expect(note.bendPoints![1].offset).to.equal(30);
        expect(note.bendPoints![1].value).to.equal(4);
        expect(note.bendPoints![2].offset).to.equal(30);
        expect(note.bendPoints![2].value).to.equal(4);
        expect(note.bendPoints![3].offset).to.equal(60);
        expect(note.bendPoints![3].value).to.equal(0);

        note = score.tracks[0].staves[0].bars[0].voices[0].beats[3].notes[0];
        expect(note.bendType).to.equal(BendType.PrebendRelease);
        expect(note.bendPoints!.length).to.equal(2);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(2);
        expect(note.bendPoints![1].offset).to.equal(60);
        expect(note.bendPoints![1].value).to.equal(0);

        note = score.tracks[0].staves[0].bars[0].voices[0].beats[4].notes[0];
        expect(note.bendType).to.equal(BendType.PrebendBend);
        expect(note.bendPoints!.length).to.equal(2);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(2);
        expect(note.bendPoints![1].offset).to.equal(60);
        expect(note.bendPoints![1].value).to.equal(4);

        note = score.tracks[0].staves[0].bars[1].voices[0].beats[0].notes[0];
        expect(note.bendType).to.equal(BendType.BendRelease);
        expect(note.bendPoints!.length).to.equal(4);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(0);
        expect(note.bendPoints![1].offset).to.equal(30);
        expect(note.bendPoints![1].value).to.equal(2);
        expect(note.bendPoints![2].offset).to.equal(30);
        expect(note.bendPoints![2].value).to.equal(2);
        expect(note.bendPoints![3].offset).to.equal(60);
        expect(note.bendPoints![3].value).to.equal(0);

        note = score.tracks[0].staves[0].bars[1].voices[0].beats[0].notes[1];
        expect(note.bendType).to.equal(BendType.BendRelease);
        expect(note.bendPoints!.length).to.equal(4);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(0);
        expect(note.bendPoints![1].offset).to.equal(30);
        expect(note.bendPoints![1].value).to.equal(2);
        expect(note.bendPoints![2].offset).to.equal(30);
        expect(note.bendPoints![2].value).to.equal(2);
        expect(note.bendPoints![3].offset).to.equal(60);
        expect(note.bendPoints![3].value).to.equal(0);

        note = score.tracks[0].staves[0].bars[1].voices[0].beats[0].notes[2];
        expect(note.bendType).to.equal(BendType.None);

        note = score.tracks[0].staves[0].bars[1].voices[0].beats[1].notes[0];
        expect(note.bendType).to.equal(BendType.Custom);
        expect(note.bendPoints!.length).to.equal(12);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(1);
        expect(note.bendPoints![1].offset).to.equal(10);
        expect(note.bendPoints![1].value).to.equal(1);
        expect(note.bendPoints![2].offset).to.equal(10);
        expect(note.bendPoints![2].value).to.equal(1);
        expect(note.bendPoints![3].offset).to.equal(20);
        expect(note.bendPoints![3].value).to.equal(3);
        expect(note.bendPoints![4].offset).to.equal(20);
        expect(note.bendPoints![4].value).to.equal(3);
        expect(note.bendPoints![5].offset).to.equal(30);
        expect(note.bendPoints![5].value).to.equal(4);
        expect(note.bendPoints![6].offset).to.equal(30);
        expect(note.bendPoints![6].value).to.equal(4);
        expect(note.bendPoints![7].offset).to.equal(40);
        expect(note.bendPoints![7].value).to.equal(8);
        expect(note.bendPoints![8].offset).to.equal(40);
        expect(note.bendPoints![8].value).to.equal(8);
        expect(note.bendPoints![9].offset).to.equal(50);
        expect(note.bendPoints![9].value).to.equal(4);
        expect(note.bendPoints![10].offset).to.equal(50);
        expect(note.bendPoints![10].value).to.equal(4);
        expect(note.bendPoints![11].offset).to.equal(60);
        expect(note.bendPoints![11].value).to.equal(8);

        note = score.tracks[0].staves[0].bars[1].voices[0].beats[2].notes[0];
        expect(note.bendType).to.equal(BendType.PrebendRelease);
        expect(note.bendPoints!.length).to.equal(2);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(8);
        expect(note.bendPoints![1].offset).to.equal(60);
        expect(note.bendPoints![1].value).to.equal(0);

        note = score.tracks[0].staves[0].bars[1].voices[0].beats[3].notes[0];
        expect(note.bendType).to.equal(BendType.Bend);
        expect(note.bendPoints!.length).to.equal(2);
        expect(note.bendPoints![0].offset).to.equal(0);
        expect(note.bendPoints![0].value).to.equal(0);
        expect(note.bendPoints![1].offset).to.equal(30);
        expect(note.bendPoints![1].value).to.equal(2);
    });

    it('partwise-basic', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/partwise-basic.xml');
        expect(score).toMatchSnapshot();
    });

    it('timewise-basic', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/timewise-basic.xml');
        expect(score).toMatchSnapshot();
    });

    it('partwise-anacrusis', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/partwise-anacrusis.xml');
        expect(score).toMatchSnapshot();
    });

    it('partwise-anacrusis-unmarked', async () => {
        // a short first measure without implicit="yes" is still a pickup
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/partwise-anacrusis-unmarked.xml');
        expect(score.masterBars[0].isAnacrusis).to.be.true;
        expect(score.masterBars[0].calculateDuration()).to.equal(480);
        expect(score.masterBars[1].isAnacrusis).to.be.false;
        expect(score.masterBars[1].start).to.equal(480);
        expect(score.masterBars[2].start).to.equal(480 + 1920);
        expect(score.tracks[0].staves[0].bars[1].voices[0].beats[0].absolutePlaybackStart).to.equal(480);
    });

    it('full-first-measure-not-anacrusis', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/timewise-basic.xml');
        expect(score.masterBars[0].isAnacrusis).to.be.false;
    });

    it('timewise-anacrusis', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/timewise-anacrusis.xml');
        expect(score).toMatchSnapshot();
    });

    it('partwise-complex-measures', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/partwise-complex-measures.xml');
        expect(score).toMatchSnapshot();
    });

    it('partwise-staff-change', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/partwise-staff-change.xml');
        expect(score).toMatchSnapshot();
    });

    it('barlines', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/barlines.xml');
        expect(score).toMatchSnapshot();
    });

    it('2102-corrupt-direction', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/2102-corrupt-direction.xml');
        expect(score).toMatchSnapshot();
    });

    it('bank', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/midi-bank.xml');

        expect(score.tracks[0].playbackInfo.program).to.equal(0);
        expect(score.tracks[0].playbackInfo.bank).to.equal(0);

        expect(score.tracks[1].playbackInfo.program).to.equal(1);
        expect(score.tracks[1].playbackInfo.bank).to.equal(77);
    });

    it('buzzroll', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/buzzroll.xml');
        expect(score).toMatchSnapshot();
    });

    describe('barnumberdisplay', async () => {
        async function testPartwise(filename: string, display: BarNumberDisplay) {
            const score = await MusicXmlImporterTestHelper.loadFile(`test-data/musicxml4/${filename}`);
            expect(score.tracks[0].staves[0].bars[1].barNumberDisplay).to.equal(display);
            expect(score.tracks[1].staves[0].bars[2].barNumberDisplay).to.equal(display);
        }

        async function testTimewise(filename: string, display: BarNumberDisplay) {
            const score = await MusicXmlImporterTestHelper.loadFile(`test-data/musicxml4/${filename}`);
            expect(score.tracks[0].staves[0].bars[1].barNumberDisplay).to.equal(display);
            expect(score.tracks[1].staves[0].bars[1].barNumberDisplay).to.equal(display);
        }

        it('partwise-none', async () =>
            await testPartwise('partwise-measure-numbering-none.xml', BarNumberDisplay.Hide));
        it('partwise-measure', async () =>
            await testPartwise('partwise-measure-numbering-measure.xml', BarNumberDisplay.AllBars));
        it('partwise-system', async () =>
            await testPartwise('partwise-measure-numbering-system.xml', BarNumberDisplay.FirstOfSystem));
        it('partwise-implicit', async () => {
            const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/partwise-anacrusis.xml');
            expect(score.tracks[0].staves[0].bars[0].barNumberDisplay).to.equal(BarNumberDisplay.Hide);
            expect(score.tracks[0].staves[0].bars[1].barNumberDisplay).to.be.undefined;
            expect(score.tracks[0].staves[0].bars[3].barNumberDisplay).to.equal(BarNumberDisplay.Hide);
            expect(score.tracks[1].staves[0].bars[0].barNumberDisplay).to.equal(BarNumberDisplay.Hide);
            expect(score.tracks[1].staves[0].bars[1].barNumberDisplay).to.be.undefined;
            expect(score.tracks[1].staves[0].bars[3].barNumberDisplay).to.equal(BarNumberDisplay.Hide);
        });

        it('timewise-none', async () =>
            await testTimewise('timewise-measure-numbering-none.xml', BarNumberDisplay.Hide));
        it('timewise-measure', async () =>
            await testTimewise('timewise-measure-numbering-measure.xml', BarNumberDisplay.AllBars));
        it('timewise-system', async () =>
            await testTimewise('timewise-measure-numbering-system.xml', BarNumberDisplay.FirstOfSystem));
        it('timewise-implicit', async () => {
            const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/timewise-anacrusis.xml');
            expect(score.tracks[0].staves[0].bars[0].barNumberDisplay).to.equal(BarNumberDisplay.Hide);
            expect(score.tracks[0].staves[0].bars[1].barNumberDisplay).to.be.undefined;
            expect(score.tracks[0].staves[0].bars[3].barNumberDisplay).to.equal(BarNumberDisplay.Hide);
            expect(score.tracks[1].staves[0].bars[0].barNumberDisplay).to.equal(BarNumberDisplay.Hide);
            expect(score.tracks[1].staves[0].bars[1].barNumberDisplay).to.be.undefined;
            expect(score.tracks[1].staves[0].bars[3].barNumberDisplay).to.equal(BarNumberDisplay.Hide);
        });
    });

    it('systems-layout-from-line-breaks', async () => {
        const score = await MusicXmlImporterTestHelper.loadFile(
            'test-data/musicxml3/systems-layout.musicxml'
        );

        // 8 bars total with new-system="yes" on bar 5 (index 4)
        expect(score.masterBars.length).to.equal(8);

        // lineBreaks should contain bar index 4 (where new-system is set)
        expect(score.tracks[0].lineBreaks).to.not.be.undefined;
        expect(score.tracks[0].lineBreaks!.has(4)).to.be.true;

        // systemsLayout should be [4, 4]: 4 bars in first system, 4 bars in second
        expect(score.tracks[0].systemsLayout).to.deep.equal([4, 4]);

        // score-level layout should also be populated for multi-track rendering
        expect(score.systemsLayout).to.deep.equal([4, 4]);
    });

    it('midbar-clef-change', async () => {
        const score = await MusicXmlImporterTestHelper.testReferenceFile('test-data/musicxml4/midbar-clef-change.xml');
        const bars = score.tracks[0].staves[0].bars;

        // bar 1 starts in bass clef and switches to treble clef before the third beat
        expect(bars[0].clef).to.equal(Clef.F4);
        expect(bars[0].clefChanges.length).to.equal(1);
        const beats = bars[0].voices[0].beats;
        expect(bars[0].getClefAt(beats[1].displayStart)).to.equal(Clef.F4);
        expect(bars[0].getClefAt(beats[2].displayStart)).to.equal(Clef.G2);
        expect(bars[0].getClefAt(beats[3].displayStart)).to.equal(Clef.G2);
        expect(bars[0].endClef).to.equal(Clef.G2);

        // bar 2 has no clef of its own and continues in the clef in effect at the end of bar 1
        expect(bars[1].clef).to.equal(Clef.G2);
        expect(bars[1].clefChanges.length).to.equal(0);

        // bar 3 switches back
        expect(bars[2].clef).to.equal(Clef.F4);
    });

    it('tie-in-transposed-part', async () => {
        // the part sounds an octave lower than written; the tie must still connect
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/tie-transposed.xml');
        const beats = score.tracks[0].staves[0].bars[0].voices[0].beats;
        expect(beats[0].notes[0].realValue).to.equal(beats[1].notes[0].realValue);
        expect(beats[0].notes[0].isTieOrigin).to.be.true;
        expect(beats[1].notes[0].isTieDestination).to.be.true;
        expect(beats[1].notes[0].tieOrigin).to.equal(beats[0].notes[0]);
        expect(beats[2].notes[0].isTieDestination).to.be.false;
    });

    it('octave-shift-per-staff', async () => {
        // the 8va is written on the upper staff only; the lower staff stays at pitch
        const score = await MusicXmlImporterTestHelper.loadFile('test-data/musicxml4/octave-shift-per-staff.xml');
        const [upper, lower] = score.tracks[0].staves;
        const ottavas = (bar: (typeof upper.bars)[0]) =>
            bar.voices.flatMap(v => v.beats.filter(b => !b.isEmpty).map(b => b.ottava));

        expect(ottavas(upper.bars[0])).to.deep.equal([Ottavia.Regular, Ottavia._8va]);
        expect(ottavas(upper.bars[1])).to.deep.equal([Ottavia._8va, Ottavia.Regular]);
        expect(ottavas(lower.bars[0])).to.deep.equal([Ottavia.Regular, Ottavia.Regular]);
        expect(ottavas(lower.bars[1])).to.deep.equal([Ottavia.Regular]);
    });
});
