/**
 * ZERO-DEPENDENCY MICROSOFT WORD (.DOCX) GENERATOR FOR RPP WAFA
 * Menghasilkan file OpenXML (.docx) murni di browser sesuai format resmi Contoh RPP Wafa:
 * - Kertas A4 (210mm x 297mm / 11906 x 16838 twips), Margin 1 inci (1440 twips)
 * - Font Times New Roman 12pt
 * - Tabel Identitas (Logo Wafa + 2 kolom metadata), Tabel 5P (border hitam), Tabel Tanda Tangan (+ foto TTD)
 * - Mendukung ekspor 1 RPP maupun banyak RPP sekaligus dalam 1 file .docx
 */
(function (global) {
    'use strict';

    // =========================================================
    // 1. MINIMAL ZIP BUILDER (STORE METHOD - TANPA DEPENDENSI)
    // =========================================================
    const crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) {
            c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        }
        crcTable[n] = c >>> 0;
    }

    function crc32(bytes) {
        let c = 0xffffffff;
        for (let i = 0; i < bytes.length; i++) {
            c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
        }
        return (c ^ 0xffffffff) >>> 0;
    }

    function createZipBlob(files) {
        const encoder = new TextEncoder();
        const localParts = [];
        const centralParts = [];
        let offset = 0;

        const now = new Date();
        const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((now.getSeconds() >> 1) & 0x1f);
        const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);

        files.forEach(file => {
            const nameBytes = encoder.encode(file.name);
            const dataBytes = (typeof file.data === 'string') ? encoder.encode(file.data) : file.data;
            const crc = crc32(dataBytes);
            const size = dataBytes.length;

            // Local File Header (30 bytes + filename)
            const localHeader = new Uint8Array(30 + nameBytes.length);
            const lv = new DataView(localHeader.buffer);
            lv.setUint32(0, 0x04034b50, true);
            lv.setUint16(4, 20, true);       // version needed
            lv.setUint16(6, 0x0800, true);   // UTF-8 filename flag
            lv.setUint16(8, 0, true);        // STORE compression (0)
            lv.setUint16(10, dosTime, true);
            lv.setUint16(12, dosDate, true);
            lv.setUint32(14, crc, true);
            lv.setUint32(18, size, true);
            lv.setUint32(22, size, true);
            lv.setUint16(26, nameBytes.length, true);
            lv.setUint16(28, 0, true);
            localHeader.set(nameBytes, 30);

            localParts.push(localHeader, dataBytes);

            // Central Directory Header (46 bytes + filename)
            const centralHeader = new Uint8Array(46 + nameBytes.length);
            const cv = new DataView(centralHeader.buffer);
            cv.setUint32(0, 0x02014b50, true);
            cv.setUint16(4, 20, true);
            cv.setUint16(6, 20, true);
            cv.setUint16(8, 0x0800, true);
            cv.setUint16(10, 0, true);
            cv.setUint16(12, dosTime, true);
            cv.setUint16(14, dosDate, true);
            cv.setUint32(16, crc, true);
            cv.setUint32(20, size, true);
            cv.setUint32(24, size, true);
            cv.setUint16(28, nameBytes.length, true);
            cv.setUint16(30, 0, true);
            cv.setUint16(32, 0, true);
            cv.setUint16(34, 0, true);
            cv.setUint16(36, 0, true);
            cv.setUint32(38, 0, true);
            cv.setUint32(42, offset, true);
            centralHeader.set(nameBytes, 46);

            centralParts.push(centralHeader);
            offset += localHeader.length + size;
        });

        let centralSize = 0;
        centralParts.forEach(p => { centralSize += p.length; });

        // End of Central Directory (22 bytes)
        const eocd = new Uint8Array(22);
        const ev = new DataView(eocd.buffer);
        ev.setUint32(0, 0x06054b50, true);
        ev.setUint16(4, 0, true);
        ev.setUint16(6, 0, true);
        ev.setUint16(8, files.length, true);
        ev.setUint16(10, files.length, true);
        ev.setUint32(12, centralSize, true);
        ev.setUint32(16, offset, true);
        ev.setUint16(20, 0, true);

        const allParts = [...localParts, ...centralParts, eocd];
        return new Blob(allParts, { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    }

    // =========================================================
    // 2. HELPERS XML & KONVERSI GAMBAR KE PNG
    // =========================================================
    function escapeXml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    }

    function base64ToUint8Array(base64) {
        const binStr = atob(base64);
        const bytes = new Uint8Array(binStr.length);
        for (let i = 0; i < binStr.length; i++) {
            bytes[i] = binStr.charCodeAt(i);
        }
        return bytes;
    }

    function readPngDimensions(bytes) {
        if (bytes.length > 24 && bytes[0] === 0x89 && bytes[1] === 0x50) {
            const w = (bytes[16] << 24) | (bytes[17] << 16) | (bytes[18] << 8) | bytes[19];
            const h = (bytes[20] << 24) | (bytes[21] << 16) | (bytes[22] << 8) | bytes[23];
            return { width: w >>> 0, height: h >>> 0 };
        }
        return { width: 122, height: 69 };
    }

    async function dataUrlToPngInfo(dataUrl) {
        if (!dataUrl || typeof dataUrl !== 'string') return null;

        // Jika sudah PNG base64 valid, langsung decode
        if (dataUrl.startsWith('data:image/png;base64,')) {
            const bytes = base64ToUint8Array(dataUrl.slice('data:image/png;base64,'.length));
            const dims = readPngDimensions(bytes);
            return { bytes, ...dims };
        }

        // Untuk SVG/JPG/WebP, render lewat canvas menjadi PNG (hanya di browser)
        if (typeof document === 'undefined') return null;

        return new Promise(resolve => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                try {
                    const canvas = document.createElement('canvas');
                    canvas.width = img.naturalWidth || 240;
                    canvas.height = img.naturalHeight || 120;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0);
                    const pngDataUrl = canvas.toDataURL('image/png');
                    const bytes = base64ToUint8Array(pngDataUrl.slice('data:image/png;base64,'.length));
                    resolve({ bytes, width: canvas.width, height: canvas.height });
                } catch (e) {
                    resolve(null);
                }
            };
            img.onerror = () => resolve(null);
            img.src = dataUrl;
        });
    }

    function fitImageEmu(origW, origH, maxWidthCm, maxHeightCm) {
        const EMU_PER_CM = 360000;
        const maxCx = maxWidthCm * EMU_PER_CM;
        const maxCy = maxHeightCm * EMU_PER_CM;
        const ratio = Math.min(maxCx / Math.max(1, origW), maxCy / Math.max(1, origH));
        return {
            cx: Math.round(origW * ratio),
            cy: Math.round(origH * ratio)
        };
    }

    function buildDrawingXml(rId, docPrId, cx, cy, name) {
        return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${docPrId}" name="${escapeXml(name)}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${docPrId}" name="${escapeXml(name)}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
    }

    function makeRun(text, bold = false, szHalfPts = 24) {
        const rPr = bold
            ? `<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:b/><w:sz w:val="${szHalfPts}"/><w:szCs w:val="${szHalfPts}"/></w:rPr>`
            : `<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="${szHalfPts}"/><w:szCs w:val="${szHalfPts}"/></w:rPr>`;
        return `<w:r>${rPr}<w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r>`;
    }

    function makeParagraph(runsXml, { align = 'left', spaceBefore = 0, spaceAfter = 0, line = 240 } = {}) {
        const jc = align !== 'left' ? `<w:jc w:val="${align}"/>` : '';
        return `<w:p><w:pPr>${jc}<w:spacing w:before="${spaceBefore}" w:after="${spaceAfter}" w:line="${line}" w:lineRule="auto"/></w:pPr>${runsXml}</w:p>`;
    }

    // Format pintar isi Kegiatan (menebalkan judul seperti "Penanaman Konsep", "a. Penjelasan :", "Baca Simak Klasikal (BSK)", dll.)
    function buildFormattedCellParagraphs(text, align = 'left', forceBold = false) {
        const lines = String(text || '-').split(/\r?\n/);
        const boldPrefixes = [
            'a. Penjelasan :',
            'a. Penjelasan:',
            'b. Pengulangan :',
            'b. Pengulangan:'
        ];
        const exactBoldLines = [
            'Penanaman Konsep',
            'Baca Simak Klasikal (BSK)',
            'Baca Simak Privat (BSP)'
        ];

        return lines.map((line) => {
            const trimmed = line.trim();
            const spaceAfter = 0;

            if (forceBold || exactBoldLines.includes(trimmed)) {
                return makeParagraph(makeRun(line, true), { align, spaceAfter });
            }

            const matchedPrefix = boldPrefixes.find(p => trimmed.startsWith(p));
            if (matchedPrefix) {
                const splitIdx = line.indexOf(matchedPrefix) + matchedPrefix.length;
                const head = line.slice(0, splitIdx);
                const tail = line.slice(splitIdx);
                return makeParagraph(makeRun(head, true) + makeRun(tail, false), { align, spaceAfter });
            }

            return makeParagraph(makeRun(line, false), { align, spaceAfter });
        }).join('');
    }

    // =========================================================
    // 3. PEMBANGUN HALAMAN RPP TUNGGAL DALAM OPENXML
    // =========================================================
    function buildSingleRppPageXml(doc, mediaRefs, docPrCounter) {
        const borderNone = `<w:tcBorders><w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/></w:tcBorders>`;
        const borderSolid = `<w:tcBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:left w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:right w:val="single" w:sz="4" w:space="0" w:color="000000"/></w:tcBorders>`;
        const cellMarMeta = `<w:tcMar><w:top w:w="20" w:type="dxa"/><w:bottom w:w="20" w:type="dxa"/><w:left w:w="35" w:type="dxa"/><w:right w:w="35" w:type="dxa"/></w:tcMar>`;
        const cellMarMain = `<w:tcMar><w:top w:w="50" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tcMar>`;

        // 1. Judul RPP
        const titleXml = makeParagraph(
            makeRun(doc['judul-rpp'] || 'Rencana Pelaksanaan Pembelajaran (RPP) Wafa', true),
            { align: 'center', spaceBefore: 0, spaceAfter: 120 }
        );

        // 2. Tabel Metadata & Logo (lebar total 10200 twips agar teks tidak banyak membungkus)
        const metaRowsData = [
            ['Buku', doc.buku || '', 'Pertemuan', doc.pertemuan || ''],
            ['Aspek', doc.aspek || '', 'Kelas', doc.kelas || ''],
            ['Materi', doc.materi || '', 'Semester', doc.semester || ''],
            ['Indikator', doc.indikator || '', 'Waktu', doc['waktu-total'] || '']
        ];

        const logoInfo = mediaRefs.logo;
        const logoCellContent = logoInfo
            ? makeParagraph(
                buildDrawingXml(logoInfo.rId, docPrCounter.next(), logoInfo.cx, logoInfo.cy, 'Logo Wafa'),
                { align: 'center', spaceAfter: 0 }
              )
            : makeParagraph(makeRun(''), { align: 'center' });

        const metaRowsXml = metaRowsData.map((row, idx) => {
            const vMerge = idx === 0 ? '<w:vMerge w:val="restart"/>' : '<w:vMerge/>';
            const logoCell = `<w:tc><w:tcPr><w:tcW w:w="1150" w:type="dxa"/>${vMerge}${borderNone}${cellMarMeta}</w:tcPr>${idx === 0 ? logoCellContent : makeParagraph(makeRun(''))}</w:tc>`;

            const c2 = `<w:tc><w:tcPr><w:tcW w:w="1080" w:type="dxa"/>${borderNone}${cellMarMeta}</w:tcPr>${makeParagraph(makeRun(row[0], false))}</w:tc>`;
            const c3 = `<w:tc><w:tcPr><w:tcW w:w="150" w:type="dxa"/>${borderNone}${cellMarMeta}</w:tcPr>${makeParagraph(makeRun(':', false))}</w:tc>`;
            const c4 = `<w:tc><w:tcPr><w:tcW w:w="4240" w:type="dxa"/>${borderNone}${cellMarMeta}</w:tcPr>${buildFormattedCellParagraphs(row[1], 'left', true)}</w:tc>`;
            const c5 = `<w:tc><w:tcPr><w:tcW w:w="200" w:type="dxa"/>${borderNone}</w:tcPr>${makeParagraph(makeRun(''))}</w:tc>`;
            const c6 = `<w:tc><w:tcPr><w:tcW w:w="1300" w:type="dxa"/>${borderNone}${cellMarMeta}</w:tcPr>${makeParagraph(makeRun(row[2], false))}</w:tc>`;
            const c7 = `<w:tc><w:tcPr><w:tcW w:w="150" w:type="dxa"/>${borderNone}${cellMarMeta}</w:tcPr>${makeParagraph(makeRun(':', false))}</w:tc>`;
            const c8 = `<w:tc><w:tcPr><w:tcW w:w="1930" w:type="dxa"/>${borderNone}${cellMarMeta}</w:tcPr>${makeParagraph(makeRun(row[3], true))}</w:tc>`;

            return `<w:tr>${logoCell}${c2}${c3}${c4}${c5}${c6}${c7}${c8}</w:tr>`;
        }).join('');

        const metaTableXml = `
            <w:tbl>
                <w:tblPr><w:tblW w:w="10200" w:type="dxa"/><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>
                <w:tblGrid><w:gridCol w:w="1150"/><w:gridCol w:w="1080"/><w:gridCol w:w="150"/><w:gridCol w:w="4240"/><w:gridCol w:w="200"/><w:gridCol w:w="1300"/><w:gridCol w:w="150"/><w:gridCol w:w="1930"/></w:tblGrid>
                ${metaRowsXml}
            </w:tbl>
            ${makeParagraph(makeRun('', false, 8), { spaceAfter: 60, line: 160 })}
        `;

        // 3. Tabel Utama 5P (lebar total 10200 twips)
        const headerRowXml = `<w:tr><w:trPr><w:tblHeader/></w:trPr>
            <w:tc><w:tcPr><w:tcW w:w="600" w:type="dxa"/>${borderSolid}${cellMarMain}<w:vAlign w:val="center"/></w:tcPr>${makeParagraph(makeRun('5', true), { align: 'center', spaceAfter: 0 })}${makeParagraph(makeRun('P', true), { align: 'center' })}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="6750" w:type="dxa"/>${borderSolid}${cellMarMain}<w:vAlign w:val="center"/></w:tcPr>${makeParagraph(makeRun('KEGIATAN', true), { align: 'center' })}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="1650" w:type="dxa"/>${borderSolid}${cellMarMain}<w:vAlign w:val="center"/></w:tcPr>${makeParagraph(makeRun('SARANA', true), { align: 'center' })}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="1200" w:type="dxa"/>${borderSolid}${cellMarMain}<w:vAlign w:val="center"/></w:tcPr>${makeParagraph(makeRun('WAKTU', true), { align: 'center' })}</w:tc>
        </w:tr>`;

        const pRowsXml = ['1', '2', '3', '4', '5'].map(num => {
            const keg = doc[`p${num}-keg`] || '-';
            const sar = doc[`p${num}-sarana`] || '-';
            const wak = doc[`p${num}-waktu`] || '-';

            return `<w:tr>
                <w:tc><w:tcPr><w:tcW w:w="600" w:type="dxa"/>${borderSolid}${cellMarMain}</w:tcPr>${makeParagraph(makeRun(`P${num}`, true), { align: 'center' })}</w:tc>
                <w:tc><w:tcPr><w:tcW w:w="6750" w:type="dxa"/>${borderSolid}${cellMarMain}</w:tcPr>${buildFormattedCellParagraphs(keg, 'left')}</w:tc>
                <w:tc><w:tcPr><w:tcW w:w="1650" w:type="dxa"/>${borderSolid}${cellMarMain}</w:tcPr>${buildFormattedCellParagraphs(sar, 'center')}</w:tc>
                <w:tc><w:tcPr><w:tcW w:w="1200" w:type="dxa"/>${borderSolid}${cellMarMain}</w:tcPr>${makeParagraph(makeRun(wak, false), { align: 'center' })}</w:tc>
            </w:tr>`;
        }).join('');

        const mainTableXml = `
            <w:tbl>
                <w:tblPr><w:tblW w:w="10200" w:type="dxa"/><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:left w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:right w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/></w:tblBorders></w:tblPr>
                <w:tblGrid><w:gridCol w:w="600"/><w:gridCol w:w="6750"/><w:gridCol w:w="1650"/><w:gridCol w:w="1200"/></w:tblGrid>
                ${headerRowXml}
                ${pRowsXml}
            </w:tbl>
            ${makeParagraph(makeRun('', false, 16), { spaceAfter: 160, line: 240 })}
        `;

        // 4. Tabel Tanda Tangan (4 baris x 3 kolom agar tanggal, jabatan, slot TTD, & nama 100% sejajar horizontal)
        const jab1Lines = String(doc['jabatan-1'] || 'Mengetahui,\nKepala SDIT Ihsanul Amal').split(/\r?\n/);
        const jab2Lines = String(doc['jabatan-2'] || 'Guru Wafa').split(/\r?\n/);
        const ttd1Info = mediaRefs.ttd1;
        const ttd2Info = mediaRefs.ttd2;

        const leftTtdSlot = ttd1Info
            ? makeParagraph(buildDrawingXml(ttd1Info.rId, docPrCounter.next(), ttd1Info.cx, ttd1Info.cy, 'TTD Kepsek'), { align: 'center', spaceBefore: 30, spaceAfter: 30 })
            : makeParagraph(makeRun(''), { spaceAfter: 720 });

        const rightTtdSlot = ttd2Info
            ? makeParagraph(buildDrawingXml(ttd2Info.rId, docPrCounter.next(), ttd2Info.cx, ttd2Info.cy, 'TTD Guru'), { align: 'center', spaceBefore: 30, spaceAfter: 30 })
            : makeParagraph(makeRun(''), { spaceAfter: 720 });

        const row1DateXml = `<w:tr><w:trPr><w:cantSplit/></w:trPr>
            <w:tc><w:tcPr><w:tcW w:w="3700" w:type="dxa"/>${borderNone}</w:tcPr>${makeParagraph(makeRun(''), { align: 'center', spaceAfter: 20 })}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="2400" w:type="dxa"/>${borderNone}</w:tcPr>${makeParagraph(makeRun(''))}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="4100" w:type="dxa"/>${borderNone}</w:tcPr>${makeParagraph(makeRun(doc.tanggal || '', false), { align: 'center', spaceAfter: 20 })}</w:tc>
        </w:tr>`;

        const row2TitleXml = `<w:tr><w:trPr><w:cantSplit/></w:trPr>
            <w:tc><w:tcPr><w:tcW w:w="3700" w:type="dxa"/>${borderNone}</w:tcPr>${jab1Lines.map(l => makeParagraph(makeRun(l, false), { align: 'center', spaceAfter: 0 })).join('')}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="2400" w:type="dxa"/>${borderNone}</w:tcPr>${makeParagraph(makeRun(''))}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="4100" w:type="dxa"/>${borderNone}</w:tcPr>${jab2Lines.map(l => makeParagraph(makeRun(l, false), { align: 'center', spaceAfter: 0 })).join('')}</w:tc>
        </w:tr>`;

        const row3TtdXml = `<w:tr><w:trPr><w:cantSplit/><w:trHeight w:val="1050" w:hRule="atLeast"/></w:trPr>
            <w:tc><w:tcPr><w:tcW w:w="3700" w:type="dxa"/>${borderNone}<w:vAlign w:val="center"/></w:tcPr>${leftTtdSlot}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="2400" w:type="dxa"/>${borderNone}</w:tcPr>${makeParagraph(makeRun(''))}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="4100" w:type="dxa"/>${borderNone}<w:vAlign w:val="center"/></w:tcPr>${rightTtdSlot}</w:tc>
        </w:tr>`;

        const row4NameXml = `<w:tr><w:trPr><w:cantSplit/></w:trPr>
            <w:tc><w:tcPr><w:tcW w:w="3700" w:type="dxa"/>${borderNone}</w:tcPr>${makeParagraph(makeRun(doc['nama-1'] || '', false), { align: 'center' })}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="2400" w:type="dxa"/>${borderNone}</w:tcPr>${makeParagraph(makeRun(''))}</w:tc>
            <w:tc><w:tcPr><w:tcW w:w="4100" w:type="dxa"/>${borderNone}</w:tcPr>${makeParagraph(makeRun(doc['nama-2'] || '', false), { align: 'center' })}</w:tc>
        </w:tr>`;

        const signTableXml = `
            <w:tbl>
                <w:tblPr><w:tblW w:w="10200" w:type="dxa"/><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>
                <w:tblGrid><w:gridCol w:w="3700"/><w:gridCol w:w="2400"/><w:gridCol w:w="4100"/></w:tblGrid>
                ${row1DateXml}
                ${row2TitleXml}
                ${row3TtdXml}
                ${row4NameXml}
            </w:tbl>
        `;

        return titleXml + metaTableXml + mainTableXml + signTableXml;
    }

    // =========================================================
    // 4. API UTAMA: EKSPOR KE FILE .DOCX
    // =========================================================
    async function exportRppToDocx(docList, filename = 'RPP_Wafa.docx') {
        if (!Array.isArray(docList) || docList.length === 0) {
            throw new Error('Tidak ada dokumen RPP untuk diekspor.');
        }

        const mediaFiles = [];
        const relsEntries = [
            `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`
        ];
        const imageCache = new Map();
        let nextRelIdx = 2;

        async function registerImage(dataUrl, maxW, maxH) {
            if (!dataUrl || dataUrl.includes('LOGO WAFA')) return null;
            const cacheKey = `${dataUrl.slice(0, 80)}_${dataUrl.length}_${maxW}_${maxH}`;
            if (imageCache.has(cacheKey)) return imageCache.get(cacheKey);

            const pngInfo = await dataUrlToPngInfo(dataUrl);
            if (!pngInfo) return null;

            const idx = nextRelIdx++;
            const rId = `rId${idx}`;
            const fileName = `media/img_${idx}.png`;
            const { cx, cy } = fitImageEmu(pngInfo.width, pngInfo.height, maxW, maxH);

            mediaFiles.push({ name: `word/${fileName}`, data: pngInfo.bytes });
            relsEntries.push(`<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${fileName}"/>`);

            const ref = { rId, cx, cy };
            imageCache.set(cacheKey, ref);
            return ref;
        }

        let idSeq = 1;
        const docPrCounter = { next: () => idSeq++ };

        const pageBodies = [];
        for (let i = 0; i < docList.length; i++) {
            const doc = docList[i];
            const logoRef = await registerImage(doc.logo, 1.9, 1.1);
            const ttd1Ref = await registerImage(doc['ttd-1'], 3.4, 1.65);
            const ttd2Ref = await registerImage(doc['ttd-2'], 3.4, 1.65);

            const pageXml = buildSingleRppPageXml(doc, { logo: logoRef, ttd1: ttd1Ref, ttd2: ttd2Ref }, docPrCounter);
            pageBodies.push(pageXml);
        }

        const joinedBody = pageBodies.join('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');

        const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
    <w:body>
        ${joinedBody}
        <w:sectPr>
            <w:pgSz w:w="11906" w:h="16838"/>
            <w:pgMar w:top="680" w:right="850" w:bottom="680" w:left="850" w:header="400" w:footer="400" w:gutter="0"/>
        </w:sectPr>
    </w:body>
</w:document>`;

        const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
    <w:docDefaults>
        <w:rPrDefault>
            <w:rPr>
                <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
                <w:sz w:val="24"/>
                <w:szCs w:val="24"/>
                <w:color w:val="000000"/>
            </w:rPr>
        </w:rPrDefault>
    </w:docDefaults>
    <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
        <w:name w:val="Normal"/>
    </w:style>
</w:styles>`;

        const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
    <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
    <Default Extension="xml" ContentType="application/xml"/>
    <Default Extension="png" ContentType="image/png"/>
    <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
    <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

        const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
    <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

        const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
    ${relsEntries.join('\n    ')}
</Relationships>`;

        const zipFiles = [
            { name: '[Content_Types].xml', data: contentTypesXml },
            { name: '_rels/.rels', data: rootRelsXml },
            { name: 'word/_rels/document.xml.rels', data: docRelsXml },
            { name: 'word/styles.xml', data: stylesXml },
            { name: 'word/document.xml', data: documentXml },
            ...mediaFiles
        ];

        const blob = createZipBlob(zipFiles);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename.endsWith('.docx') ? filename : `${filename}.docx`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    global.WafaDocxExporter = {
        exportRppToDocx,
        createZipBlob
    };
})(window);
