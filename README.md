# Mainframe | JCL Analyser

Download JCL-Analyser.html and open the saved file in Edge, Chrome or Firefox. No server or installation is needed. The example has two jobs and one possible link via DEMO.DAILY.

Choose **Open files** to analyse one or more UTF-8 text members together, or paste JCL and choose **Analyse text**. Each import replaces the previous results. Multiple files are analysed separately and the editor stays empty. Filter any tab and export the matching rows to CSV. The screen shows up to 500 matches. Exports include all matches in that tab. Keep exported data local and follow your organisation's data handling rules.

## Scope

The parser reads columns 1–71 and simple comma continuations. It records explicit JOB, EXEC and DD statements. Review lists selected parsing issues. It skips inline procedure bodies and does not resolve INCLUDE members, catalogued procedures, symbols, complex continuations or conditional execution.

Links pair explicit NEW allocations kept or catalogued on normal completion with OLD or SHR references in other job cards. It skips symbolic names, temporary names, back references and relative GDGs. The 10,000-link limit is reported under Review. Check program behaviour and scheduler definitions before relying on any link. No JCL is submitted or validated.

## Tests

Run `node --test test.cjs` with Node.js 20 or later. No packages are required.
