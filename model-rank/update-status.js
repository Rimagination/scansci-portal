window.UPDATE_STATUS = {
  "science": {
    "ok": false,
    "attemptedAt": "2027-01-02T00:40:50+00:00",
    "message": ".12.16/x64/lib/python3.12/urllib/request.py\", line 1405, in https_open\n    return self.do_open(http.client.HTTPSConnection, req,\n           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/opt/hostedtoolcache/Python/3.12.16/x64/lib/python3.12/urllib/request.py\", line 1360, in do_open\n    raise URLError(err)\nurllib.error.URLError: <urlopen error [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: Hostname mismatch, certificate is not valid for 'hal.cs.princeton.edu'. (_ssl.c:1011)>"
  },
  "asta": {
    "ok": true,
    "attemptedAt": "2027-01-02T00:40:51+00:00",
    "message": "AstaBench test records: {'literature': 35, 'reading': 28, 'writing': 41, 'discovery': 30, 'reproduction': 25, 'tables': 33}"
  },
  "chart": {
    "ok": true,
    "attemptedAt": "2027-01-02T00:40:53+00:00",
    "message": "ChartMimic records: {'direct': 17, 'custom': 17}"
  },
  "inspire": {
    "ok": true,
    "attemptedAt": "2027-01-02T00:40:54+00:00",
    "message": "INSPIRE: 6 results from Table 2 of the 2026-09-27 preprint"
  },
  "recent": {
    "ok": false,
    "attemptedAt": "2027-01-02T00:40:54+00:00",
    "message": "scicon FAILED: <urlopen error [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: Hostname mismatch, certificate is not valid for 'sciconbench.cs.princeton.edu'. (_ssl.c:1011)>"
  },
  "overall": {
    "ok": true,
    "attemptedAt": "2027-01-02T00:40:56+00:00",
    "message": "aihot OK 50\narena OK 437"
  },
  "literature": {
    "ok": true,
    "attemptedAt": "2027-01-02T00:40:58+00:00",
    "message": "autoresearch OK\nscidoc OK\nlitreview OK\nresearchqa OK"
  },
  "visual": {
    "ok": true,
    "attemptedAt": "2027-01-02T00:40:59+00:00",
    "message": "figcode OK\ncharttide OK\ntablebench OK"
  },
  "extended": {
    "ok": true,
    "attemptedAt": "2027-01-02T00:40:59+00:00",
    "message": "naturebench OK\nfrontiercs2 OK\naa-index OK"
  },
  "research": {
    "ok": false,
    "attemptedAt": "2027-01-02T00:41:02+00:00",
    "message": "sle IndexError list index out of range"
  }
};
