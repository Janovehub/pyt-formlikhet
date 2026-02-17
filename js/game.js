// Spillstatus
const GAME_STATE = {
    currentQuestion: 0,
    totalQuestions: 10,
    correctAnswers: 0,
    startTime: null,
    totalTime: 0,
    penaltyTime: 0,
    questions: [],
    isAnswering: false
};

// Hjelpefunksjon for å lage superscript
function sup(n) {
    return `<sup>${n}</sup>`;
}

// Hjelpefunksjon for å lage en rettvinklet trekant (SVG)
function createTriangleSVG(a, b, c, showA = true, showB = true, showC = true, size = 150) {
    const padding = 40;
    const width = size + padding * 2;
    const height = size + padding * 2;
    
    // Skaler sidene for å passe i SVG
    const maxSide = Math.max(a, b, c);
    const scale = (size - 20) / maxSide;
    
    const pixelA = a * scale; // Katet (vertikal)
    const pixelB = b * scale; // Katet (horizontal)
    
    // Tegn trekant med ret vinkel nede til venstre
    const x1 = padding; // Top (A)
    const y1 = padding;
    const x2 = padding; // Rett vinkel (C)
    const y2 = height - padding;
    const x3 = width - padding; // B
    const y3 = height - padding;
    
    let labels = '';
    
    // Katet a (vertikal, venstre)
    if (showA) {
        labels += `<text x="${x1 - 25}" y="${(y1 + y2) / 2}" text-anchor="middle" font-size="18" font-weight="bold" fill="#333">${a}</text>`;
    } else {
        labels += `<text x="${x1 - 25}" y="${(y1 + y2) / 2}" text-anchor="middle" font-size="18" font-weight="bold" fill="#e74c3c">?</text>`;
    }
    
    // Katet b (horizontal, bunn)
    if (showB) {
        labels += `<text x="${(x2 + x3) / 2}" y="${y2 + 25}" text-anchor="middle" font-size="18" font-weight="bold" fill="#333">${b}</text>`;
    } else {
        labels += `<text x="${(x2 + x3) / 2}" y="${y2 + 25}" text-anchor="middle" font-size="18" font-weight="bold" fill="#e74c3c">?</text>`;
    }
    
    // Hypotenus c (skrå)
    if (showC) {
        labels += `<text x="${(x1 + x3) / 2 + 15}" y="${(y1 + y3) / 2 - 10}" text-anchor="middle" font-size="18" font-weight="bold" fill="#333">${c}</text>`;
    } else {
        labels += `<text x="${(x1 + x3) / 2 + 15}" y="${(y1 + y3) / 2 - 10}" text-anchor="middle" font-size="18" font-weight="bold" fill="#e74c3c">?</text>`;
    }
    
    // Rett vinkel symbol
    const rightAngleSize = 15;
    const rightAngle = `<path d="M ${x2 + rightAngleSize} ${y2} L ${x2 + rightAngleSize} ${y2 - rightAngleSize} L ${x2} ${y2 - rightAngleSize}" stroke="#333" stroke-width="2" fill="none" />`;
    
    return `
        <svg width="${width}" height="${height}" class="triangle-svg">
            <polygon points="${x1},${y1} ${x2},${y2} ${x3},${y3}" 
                     fill="#fadbd8" 
                     stroke="#e74c3c" 
                     stroke-width="3"/>
            ${rightAngle}
            ${labels}
        </svg>
    `;
}

// Hjelpefunksjon for å lage to formlike trekanter
function createSimilarTrianglesSVG(a1, b1, c1, a2, b2, c2, showSecondValues = false) {
    const size = 120;
    
    // Første trekant (liten)
    const triangle1 = createTriangleSVG(a1, b1, c1, true, true, true, size);
    
    // Andre trekant (stor)
    const triangle2 = createTriangleSVG(a2, b2, c2, !showSecondValues, !showSecondValues, !showSecondValues, size * 1.3);
    
    return `
        <div style="display: flex; gap: 40px; align-items: center; justify-content: center;">
            <div>${triangle1}</div>
            <div style="font-size: 2rem; color: #e74c3c;">~</div>
            <div>${triangle2}</div>
        </div>
    `;
}

// ===================================================================
// SPØRSMÅLSBANK – Pytagoras og Formlikhet for 2P
// ===================================================================

const QUESTION_BANK = [

    // ================================================================
    // PYTAGORAS - Finn hypotenus (katetene kjent)
    // ================================================================
    {
        text: `En rettvinklet trekant har kateter 3 og 4.<br>Hvor lang er hypotenusen?`,
        figure: () => createTriangleSVG(3, 4, '?', true, true, false),
        correct: `5`,
        options: [`5`, `7`, `12`, `25`]
    },
    {
        text: `En rettvinklet trekant har kateter 6 og 8.<br>Hvor lang er hypotenusen?`,
        figure: () => createTriangleSVG(6, 8, '?', true, true, false),
        correct: `10`,
        options: [`10`, `14`, `48`, `100`]
    },
    {
        text: `En rettvinklet trekant har kateter 5 og 12.<br>Hvor lang er hypotenusen?`,
        figure: () => createTriangleSVG(5, 12, '?', true, true, false),
        correct: `13`,
        options: [`13`, `17`, `60`, `169`]
    },
    {
        text: `En rettvinklet trekant har kateter 8 og 15.<br>Hvor lang er hypotenusen?`,
        figure: () => createTriangleSVG(8, 15, '?', true, true, false),
        correct: `17`,
        options: [`17`, `23`, `120`, `289`]
    },
    {
        text: `En rettvinklet trekant har kateter 7 og 24.<br>Hvor lang er hypotenusen?`,
        figure: () => createTriangleSVG(7, 24, '?', true, true, false),
        correct: `25`,
        options: [`25`, `31`, `168`, `625`]
    },
    {
        text: `En rettvinklet trekant har kateter 9 og 12.<br>Hvor lang er hypotenusen?`,
        figure: () => createTriangleSVG(9, 12, '?', true, true, false),
        correct: `15`,
        options: [`15`, `21`, `108`, `225`]
    },
    {
        text: `En rettvinklet trekant har kateter 5 og 12.<br>Hva er c?`,
        figure: () => createTriangleSVG(5, 12, '?', true, true, false),
        correct: `13`,
        options: [`13`, `17`, `7`, `25`]
    },
    {
        text: `a = 6, b = 8<br>Hva er c?`,
        figure: () => createTriangleSVG(6, 8, '?', true, true, false),
        correct: `10`,
        options: [`10`, `14`, `48`, `100`]
    },

    // ================================================================
    // PYTAGORAS - Finn katet (hypotenus og én katet kjent)
    // ================================================================
    {
        text: `En rettvinklet trekant har hypotenus 13 og én katet 5.<br>Hvor lang er den andre kateten?`,
        figure: () => createTriangleSVG('?', 5, 13, false, true, true),
        correct: `12`,
        options: [`12`, `8`, `18`, `65`]
    },
    {
        text: `En rettvinklet trekant har hypotenus 25 og én katet 7.<br>Hvor lang er den andre kateten?`,
        figure: () => createTriangleSVG(7, '?', 25, true, false, true),
        correct: `24`,
        options: [`24`, `18`, `32`, `175`]
    },
    {
        text: `En rettvinklet trekant har hypotenus 10 og én katet 6.<br>Hvor lang er den andre kateten?`,
        figure: () => createTriangleSVG('?', 6, 10, false, true, true),
        correct: `8`,
        options: [`8`, `4`, `16`, `60`]
    },
    {
        text: `En rettvinklet trekant har hypotenus 17 og én katet 8.<br>Hvor lang er den andre kateten?`,
        figure: () => createTriangleSVG(8, '?', 17, true, false, true),
        correct: `15`,
        options: [`15`, `9`, `25`, `136`]
    },
    {
        text: `En rettvinklet trekant har hypotenus 15 og én katet 9.<br>Hvor lang er den andre kateten?`,
        figure: () => createTriangleSVG('?', 9, 15, false, true, true),
        correct: `12`,
        options: [`12`, `6`, `24`, `135`]
    },
    {
        text: `c = 13, a = 5<br>Hva er b?`,
        figure: () => createTriangleSVG(5, '?', 13, true, false, true),
        correct: `12`,
        options: [`12`, `8`, `18`, `65`]
    },
    {
        text: `c = 25, b = 7<br>Hva er a?`,
        figure: () => createTriangleSVG('?', 7, 25, false, true, true),
        correct: `24`,
        options: [`24`, `18`, `32`, `175`]
    },

    // ================================================================
    // PYTAGORAS - Er trekanten rettvinklet?
    // ================================================================
    {
        text: `Har en trekant med sider 3, 4 og 5 en rett vinkel?`,
        figure: null,
        correct: `Ja`,
        options: [`Ja`, `Nei`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `Har en trekant med sider 6, 8 og 10 en rett vinkel?`,
        figure: null,
        correct: `Ja`,
        options: [`Ja`, `Nei`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `Har en trekant med sider 5, 12 og 13 en rett vinkel?`,
        figure: null,
        correct: `Ja`,
        options: [`Ja`, `Nei`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `Har en trekant med sider 4, 5 og 6 en rett vinkel?`,
        figure: null,
        correct: `Nei`,
        options: [`Nei`, `Ja`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `Har en trekant med sider 9, 12 og 15 en rett vinkel?`,
        figure: null,
        correct: `Ja`,
        options: [`Ja`, `Nei`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `Har en trekant med sider 7, 24 og 25 en rett vinkel?`,
        figure: null,
        correct: `Ja`,
        options: [`Ja`, `Nei`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `Har en trekant med sider 8, 15 og 17 en rett vinkel?`,
        figure: null,
        correct: `Ja`,
        options: [`Ja`, `Nei`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `Har en trekant med sider 5, 7 og 9 en rett vinkel?`,
        figure: null,
        correct: `Nei`,
        options: [`Nei`, `Ja`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `Sjekk: 5${sup(2)} + 12${sup(2)} = 13${sup(2)}<br>Stemmer dette?`,
        figure: null,
        correct: `Ja, 25 + 144 = 169`,
        options: [`Ja, 25 + 144 = 169`, `Nei`, `Nesten`, `Umulig å regne`]
    },
    {
        text: `Sjekk: 6${sup(2)} + 8${sup(2)} = 10${sup(2)}<br>Stemmer dette?`,
        figure: null,
        correct: `Ja, 36 + 64 = 100`,
        options: [`Ja, 36 + 64 = 100`, `Nei`, `Nesten`, `Umulig å regne`]
    },

    // ================================================================
    // PYTAGORAS - Anvendelse (tekstbasert)
    // ================================================================
    {
        text: `En stige på 5 meter står 3 meter fra veggen.<br>Hvor høyt opp på veggen når stigen?`,
        figure: null,
        correct: `4 meter`,
        options: [`4 meter`, `2 meter`, `8 meter`, `25 meter`]
    },
    {
        text: `En stige på 13 meter står 5 meter fra veggen.<br>Hvor høyt opp på veggen når stigen?`,
        figure: null,
        correct: `12 meter`,
        options: [`12 meter`, `8 meter`, `18 meter`, `169 meter`]
    },
    {
        text: `En stige på 10 meter når 6 meter opp på veggen.<br>Hvor langt fra veggen står stigen?`,
        figure: null,
        correct: `8 meter`,
        options: [`8 meter`, `4 meter`, `16 meter`, `100 meter`]
    },
    {
        text: `Et rektangel er 6 cm bredt og 8 cm høyt.<br>Hvor lang er diagonalen?`,
        figure: null,
        correct: `10 cm`,
        options: [`10 cm`, `14 cm`, `48 cm`, `100 cm`]
    },
    {
        text: `Et rektangel er 5 cm bredt og 12 cm høyt.<br>Hvor lang er diagonalen?`,
        figure: null,
        correct: `13 cm`,
        options: [`13 cm`, `17 cm`, `60 cm`, `169 cm`]
    },
    {
        text: `Et kvadrat har side 5 cm.<br>Hvor lang er diagonalen?`,
        figure: null,
        correct: `5√2 cm (ca 7,1 cm)`,
        options: [`5√2 cm (ca 7,1 cm)`, `10 cm`, `25 cm`, `5 cm`]
    },
    {
        text: `Et kvadrat har diagonal 10 cm.<br>Hvor lang er siden?`,
        figure: null,
        correct: `5√2 cm (ca 7,1 cm)`,
        options: [`5√2 cm (ca 7,1 cm)`, `10 cm`, `5 cm`, `20 cm`]
    },

    // ================================================================
    // FORMLIKHET - Finn ukjent side
    // ================================================================
    {
        text: `To trekanter er formlike. Forholdet er 1:2.<br>Den lille trekanten har en side på 3 cm.<br>Hvor lang er den tilsvarende siden i den store?`,
        figure: null,
        correct: `6 cm`,
        options: [`6 cm`, `1,5 cm`, `9 cm`, `12 cm`]
    },
    {
        text: `To trekanter er formlike. Forholdet er 1:3.<br>Den lille trekanten har en side på 4 cm.<br>Hvor lang er den tilsvarende siden i den store?`,
        figure: null,
        correct: `12 cm`,
        options: [`12 cm`, `4/3 cm`, `7 cm`, `16 cm`]
    },
    {
        text: `To trekanter er formlike. Forholdet er 2:3.<br>Den lille trekanten har en side på 6 cm.<br>Hvor lang er den tilsvarende siden i den store?`,
        figure: null,
        correct: `9 cm`,
        options: [`9 cm`, `4 cm`, `12 cm`, `18 cm`]
    },
    {
        text: `To trekanter er formlike. Forholdet er 3:4.<br>Den lille trekanten har en side på 9 cm.<br>Hvor lang er den tilsvarende siden i den store?`,
        figure: null,
        correct: `12 cm`,
        options: [`12 cm`, `6,75 cm`, `15 cm`, `27 cm`]
    },
    {
        text: `To trekanter er formlike. Forholdet er 2:5.<br>Den store trekanten har en side på 15 cm.<br>Hvor lang er den tilsvarende siden i den lille?`,
        figure: null,
        correct: `6 cm`,
        options: [`6 cm`, `7,5 cm`, `30 cm`, `37,5 cm`]
    },
    {
        text: `To trekanter er formlike. Forholdet er 1:4.<br>Den store trekanten har en side på 16 cm.<br>Hvor lang er den tilsvarende siden i den lille?`,
        figure: null,
        correct: `4 cm`,
        options: [`4 cm`, `8 cm`, `2 cm`, `64 cm`]
    },
    {
        text: `To formlike trekanter har forholdet 3:5.<br>Den lille har en side på 9 cm.<br>Hva er den tilsvarende siden i den store?`,
        figure: null,
        correct: `15 cm`,
        options: [`15 cm`, `12 cm`, `27 cm`, `45 cm`]
    },
    {
        text: `To formlike trekanter har forholdet 2:3.<br>Den store har en side på 12 cm.<br>Hva er den tilsvarende siden i den lille?`,
        figure: null,
        correct: `8 cm`,
        options: [`8 cm`, `18 cm`, `6 cm`, `24 cm`]
    },

    // ================================================================
    // FORMLIKHET - Forholdstall
    // ================================================================
    {
        text: `Trekant ABC er formlik med trekant DEF.<br>AB = 4 cm, DE = 8 cm.<br>Hva er forholdet (liten:stor)?`,
        figure: null,
        correct: `1:2`,
        options: [`1:2`, `2:1`, `1:4`, `4:1`]
    },
    {
        text: `Trekant ABC er formlik med trekant DEF.<br>AB = 6 cm, DE = 3 cm.<br>Hva er forholdet (ABC:DEF)?`,
        figure: null,
        correct: `2:1`,
        options: [`2:1`, `1:2`, `6:3`, `3:6`]
    },
    {
        text: `Trekant ABC ~ Trekant DEF<br>AB = 5 cm, DE = 15 cm.<br>Forholdet ABC:DEF er?`,
        figure: null,
        correct: `1:3`,
        options: [`1:3`, `3:1`, `5:15`, `15:5`]
    },
    {
        text: `To formlike trekanter har sider i forholdet 2:3.<br>Den lille trekanten har omkrets 12 cm.<br>Hva er omkretsen til den store?`,
        figure: null,
        correct: `18 cm`,
        options: [`18 cm`, `8 cm`, `24 cm`, `36 cm`]
    },
    {
        text: `To formlike trekanter har sider i forholdet 3:4.<br>Den store trekanten har omkrets 24 cm.<br>Hva er omkretsen til den lille?`,
        figure: null,
        correct: `18 cm`,
        options: [`18 cm`, `32 cm`, `12 cm`, `48 cm`]
    },
    {
        text: `Hvis to trekanter er formlike med forholdet 1:2,<br>og én side i den lille er 5 cm,<br>hvor lang er den tilsvarende siden i den store?`,
        figure: null,
        correct: `10 cm`,
        options: [`10 cm`, `2,5 cm`, `7 cm`, `25 cm`]
    },

    // ================================================================
    // FORMLIKHET - Arealforhold
    // ================================================================
    {
        text: `To formlike trekanter har linjeforholdet 2:1.<br>Hva er arealforholdet?`,
        figure: null,
        correct: `4:1`,
        options: [`4:1`, `2:1`, `8:1`, `1:4`]
    },
    {
        text: `To formlike trekanter har linjeforholdet 3:1.<br>Hva er arealforholdet?`,
        figure: null,
        correct: `9:1`,
        options: [`9:1`, `3:1`, `27:1`, `1:9`]
    },
    {
        text: `To formlike trekanter har linjeforholdet 1:2.<br>Hva er arealforholdet?`,
        figure: null,
        correct: `1:4`,
        options: [`1:4`, `1:2`, `1:8`, `4:1`]
    },
    {
        text: `To formlike trekanter har arealforholdet 4:1.<br>Hva er linjeforholdet?`,
        figure: null,
        correct: `2:1`,
        options: [`2:1`, `4:1`, `16:1`, `1:2`]
    },
    {
        text: `To formlike trekanter har arealforholdet 9:4.<br>Hva er linjeforholdet?`,
        figure: null,
        correct: `3:2`,
        options: [`3:2`, `9:4`, `81:16`, `2:3`]
    },
    {
        text: `To formlike trekanter har arealforholdet 16:1.<br>Hva er linjeforholdet?`,
        figure: null,
        correct: `4:1`,
        options: [`4:1`, `16:1`, `256:1`, `1:4`]
    },
    {
        text: `Hvis linjeforholdet mellom to formlike trekanter er 2:3,<br>og den lille trekanten har areal 12 cm${sup(2)},<br>hva er arealet til den store?`,
        figure: null,
        correct: `27 cm${sup(2)}`,
        options: [`27 cm${sup(2)}`, `18 cm${sup(2)}`, `36 cm${sup(2)}`, `54 cm${sup(2)}`]
    },
    {
        text: `Hvis arealforholdet mellom to formlike trekanter er 25:4,<br>og den lille trekanten har et areal på 8 cm${sup(2)},<br>hva er arealet til den store?`,
        figure: null,
        correct: `50 cm${sup(2)}`,
        options: [`50 cm${sup(2)}`, `25 cm${sup(2)}`, `100 cm${sup(2)}`, `200 cm${sup(2)}`]
    },

    // ================================================================
    // BLANDETE OPPGAVER
    // ================================================================
    {
        text: `En stige på 5 meter står 3 meter fra veggen og når 4 meter opp.<br>En dobbelt så lang stige (10 m) står 6 meter fra samme vegg.<br>Hvor høyt opp når denne stigen?`,
        figure: null,
        correct: `8 meter`,
        options: [`8 meter`, `6 meter`, `12 meter`, `10 meter`]
    },
    {
        text: `I en rettvinklet trekant er katetene 9 og 12.<br>Hvor lang er hypotenusen?<br>Og: Hvis en formlik trekant har hypotenus 20,<br>hvor lang er den tilsvarende kateten (tilsvarende 9)?`,
        figure: null,
        correct: `15, deretter 12`,
        options: [`15, deretter 12`, `12, deretter 9`, `15, deretter 15`, `12, deretter 12`]
    },
    {
        text: `To formlike trekanter har forholdet 1:3.<br>Den lille trekanten har sider 3, 4 og 5.<br>Hva er hypotenusen i den store trekanten?`,
        figure: null,
        correct: `15`,
        options: [`15`, `10`, `20`, `25`]
    },
    {
        text: `Trekant A har sider 3, 4, 5.<br>Trekant B har sider 6, 8, 10.<br>Er de formlike?`,
        figure: null,
        correct: `Ja, forholdet er 1:2`,
        options: [`Ja, forholdet er 1:2`, `Nei`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `Trekant A har sider 5, 12, 13.<br>Trekant B har sider 10, 24, 26.<br>Er de formlike?`,
        figure: null,
        correct: `Ja, forholdet er 1:2`,
        options: [`Ja, forholdet er 1:2`, `Nei`, `Kanskje`, `Umulig å vite`]
    },
    {
        text: `En stige på 13 meter står 5 meter fra veggen.<br>En formlik stige som er 26 meter lang,<br>hvor langt fra veggen står denne stigen?`,
        figure: null,
        correct: `10 meter`,
        options: [`10 meter`, `5 meter`, `20 meter`, `13 meter`]
    },
    {
        text: `I en rettvinklet trekant er hypotenusen 25 og én katet 15.<br>Finn den andre kateten.<br>Hvis en formlik trekant har forholdet 2:1 til denne,<br>hvor lang er hypotenusen i den store trekanten?`,
        figure: null,
        correct: `20, deretter 50`,
        options: [`20, deretter 50`, `15, deretter 30`, `25, deretter 50`, `20, deretter 25`]
    },
    {
        text: `Et rektangel er 6×8.<br>Hvor lang er diagonalen?<br>Hvis en formlik figur er dobbelt så stor,<br>hvor lang er diagonalen i den store figuren?`,
        figure: null,
        correct: `10, deretter 20`,
        options: [`10, deretter 20`, `14, deretter 28`, `10, deretter 10`, `14, deretter 14`]
    },
    {
        text: `To trekanter er formlike med forholdet 2:3.<br>Den lille trekanten har areal 24 cm${sup(2)}.<br>Hva er arealet til den store trekanten?`,
        figure: null,
        correct: `54 cm${sup(2)}`,
        options: [`54 cm${sup(2)}`, `36 cm${sup(2)}`, `81 cm${sup(2)}`, `108 cm${sup(2)}`]
    },
    {
        text: `En rettvinklet trekant har kateter 6 og 8.<br>Hvis en formlik trekant har kateten tilsvarende 6 lik 9,<br>hvor lang er hypotenusen i den store trekanten?`,
        figure: null,
        correct: `15`,
        options: [`15`, `12`, `18`, `20`]
    }
];

// ===================================================================
// HJELPEFUNKSJONER
// ===================================================================

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function validateQuestionBank() {
    const issues = [];

    QUESTION_BANK.forEach((q, index) => {
        if (!q.text || !q.options || q.options.length === 0) {
            issues.push(`Spørsmål ${index + 1}: mangler tekst eller alternativer`);
            return;
        }

        if (!q.options.includes(q.correct)) {
            issues.push(`Spørsmål ${index + 1}: riktig svar finnes ikke i alternativer`);
        }

        const uniqueOptions = new Set(q.options);
        if (uniqueOptions.size !== q.options.length) {
            issues.push(`Spørsmål ${index + 1}: dupliserte svaralternativer`);
        }

        if (q.options.some(opt => opt === 'Vet ikke' || opt === 'Kanskje')) {
            issues.push(`Spørsmål ${index + 1}: inneholder lavkvalitetssvar`);
        }

        if (q.options.length < 3) {
            issues.push(`Spørsmål ${index + 1}: for få svaralternativer`);
        }
    });

    if (issues.length > 0) {
        console.warn('Pytagoras-Formlikhet QA: Fant problemer i spørsmålsbanken');
        issues.forEach(issue => console.warn(issue));
    } else {
        console.info('Pytagoras-Formlikhet QA: Spørsmålsbanken ser bra ut');
    }
}

// ===================================================================
// SPILLFUNKSJONER
// ===================================================================

function initGame() {
    validateQuestionBank();

    // Last beste tid fra highscores
    const highscores = JSON.parse(localStorage.getItem('pytagorasHighscores')) || [];
    if (highscores.length > 0) {
        document.getElementById('best-time').textContent = formatTime(highscores[0].finalTime);
    }

    document.getElementById('start-btn').addEventListener('click', startGame);
    document.getElementById('play-again-btn').addEventListener('click', startGame);
    document.getElementById('back-btn').addEventListener('click', showStartScreen);
}

function startGame() {
    GAME_STATE.currentQuestion = 0;
    GAME_STATE.correctAnswers = 0;
    GAME_STATE.penaltyTime = 0;
    GAME_STATE.isAnswering = false;

    const shuffledQuestions = shuffleArray(QUESTION_BANK);
    GAME_STATE.questions = shuffledQuestions.slice(0, GAME_STATE.totalQuestions);

    GAME_STATE.startTime = Date.now();

    showScreen('game-screen');
    showQuestion();
    startTimer();
}

function startTimer() {
    const timerElement = document.getElementById('timer');

    const timerInterval = setInterval(() => {
        if (GAME_STATE.currentQuestion >= GAME_STATE.totalQuestions) {
            clearInterval(timerInterval);
            return;
        }

        const elapsed = Math.floor((Date.now() - GAME_STATE.startTime) / 1000);
        const totalTime = elapsed + GAME_STATE.penaltyTime;
        timerElement.textContent = formatTime(totalTime);
    }, 100);
}

function showQuestion() {
    const question = GAME_STATE.questions[GAME_STATE.currentQuestion];
    const container = document.getElementById('question-container');

    document.getElementById('question-counter').textContent =
        `Spørsmål ${GAME_STATE.currentQuestion + 1}/${GAME_STATE.totalQuestions}`;

    let html = `<div class="question-text moving">${question.text}</div>`;

    // Vis figur hvis det finnes
    if (question.figure) {
        html += `<div class="figure-container">${question.figure()}</div>`;
    } else {
        html += `<div class="figure-container"></div>`;
    }

    // Vis svaralternativer
    html += '<div class="options-container">';
    const shuffledOptions = shuffleArray(question.options);
    shuffledOptions.forEach(option => {
        html += `<button class="option-btn" data-value="${option}">${option}</button>`;
    });
    html += '</div>';

    container.innerHTML = html;

    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', handleAnswer);
    });

    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').className = 'feedback';

    GAME_STATE.isAnswering = true;
}

function handleAnswer(e) {
    if (!GAME_STATE.isAnswering) return;

    GAME_STATE.isAnswering = false;
    const selectedBtn = e.target;
    const selectedValue = selectedBtn.dataset.value;
    const question = GAME_STATE.questions[GAME_STATE.currentQuestion];
    const feedback = document.getElementById('feedback');

    const correctValue = String(question.correct);
    const isCorrect = selectedValue === correctValue;

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        feedback.textContent = 'Riktig!';
        feedback.className = 'feedback correct';
        GAME_STATE.correctAnswers++;
    } else {
        selectedBtn.classList.add('wrong');
        // Vis riktig svar
        document.querySelectorAll('.option-btn').forEach(btn => {
            if (btn.dataset.value === correctValue) {
                btn.classList.add('correct');
            }
        });
        feedback.textContent = `Feil! +25 sekunder straffetid`;
        feedback.className = 'feedback wrong';
        GAME_STATE.penaltyTime += 25;
    }

    // Deaktiver alle knapper
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.disabled = true;
    });

    setTimeout(() => {
        GAME_STATE.currentQuestion++;

        if (GAME_STATE.currentQuestion < GAME_STATE.totalQuestions) {
            showQuestion();
        } else {
            endGame();
        }
    }, 1500);
}

function endGame() {
    const totalTime = Math.floor((Date.now() - GAME_STATE.startTime) / 1000);
    const finalTime = totalTime + GAME_STATE.penaltyTime;

    // Lagre resultatet i highscore-liste
    const newResult = {
        finalTime: finalTime,
        totalTime: totalTime,
        correctAnswers: GAME_STATE.correctAnswers,
        totalQuestions: GAME_STATE.totalQuestions,
        date: new Date().toLocaleDateString('no-NO')
    };

    // Hent eksisterende highscores eller lag ny array
    let highscores = JSON.parse(localStorage.getItem('pytagorasHighscores')) || [];
    highscores.push(newResult);

    // Sorter etter total tid (raskest først)
    highscores.sort((a, b) => a.finalTime - b.finalTime);

    // Behold kun top 10
    highscores = highscores.slice(0, 10);

    // Lagre tilbake
    localStorage.setItem('pytagorasHighscores', JSON.stringify(highscores));

    // Oppdater beste tid på startskjermen
    const bestTime = formatTime(highscores[0].finalTime);
    document.getElementById('best-time').textContent = bestTime;

    // Vis resultater
    document.getElementById('total-time').textContent = formatTime(totalTime);
    document.getElementById('penalty-time').textContent = `+${formatTime(GAME_STATE.penaltyTime)}`;
    document.getElementById('final-time').textContent = formatTime(finalTime);
    document.getElementById('correct-count').textContent = `${GAME_STATE.correctAnswers}/${GAME_STATE.totalQuestions}`;

    // Vis highscore-tabell
    displayHighscores(highscores);

    showScreen('result-screen');
}

function displayHighscores(highscores) {
    const tbody = document.getElementById('highscore-list');
    tbody.innerHTML = '';

    highscores.forEach((score, index) => {
        const row = document.createElement('tr');
        if (index === 0) row.classList.add('first-place');
        if (index === 1) row.classList.add('second-place');
        if (index === 2) row.classList.add('third-place');

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${formatTime(score.finalTime)}</td>
            <td>${score.correctAnswers}/${score.totalQuestions}</td>
            <td>${score.date}</td>
        `;
        tbody.appendChild(row);
    });
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showStartScreen() {
    showScreen('start-screen');
}

// Start
document.addEventListener('DOMContentLoaded', initGame);
