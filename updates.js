/*
 * updates.js — THE ONLY FILE YOU EDIT during the season.
 *
 * Everything between the two backticks ( ` ) below is plain text.
 *
 *   WEEK 12            Starts a week. Every line below it belongs to that week.
 *   rams 67.2          ODDS: the HOME team and its win %. (The away team gets 100 - home - tie chance.)
 *   packers 24, rams 17   FINAL SCORE: the two teams and their scores, in either order.
 *                      Add one when a game ends. That game is then locked for visitors, and when every
 *                      game in a week has a final line, that week's tab disappears.
 *   # anything         A line starting with # is a note to yourself and is ignored.
 *
 * Fix a mistake by editing its line. Reopen a game by deleting its final-score line.
 * Team names can be abbreviations (LAR), nicknames (rams) or full names (Los Angeles Rams).
 * Check your work by opening index.html?check (type ?check on the end of the page address). It lists
 * any line it could not read, and under which WEEK it was.
 */
var UPDATES = `

# ---------- Settings ----------
tie chance: 0.3
seasons: 20000

# ---------- Week 12 ----------
WEEK 12
rams 67.2
lions 55.3
cowboys 82.9
bills 53.1
steelers 38.4
texans 83.4
bengals 80.7
dolphins 30.4
vikings 80.2
colts 52.8
jaguars 89.4
chargers 59.3
49ers 68.3
cardinals 37.2
browns 67.5
buccaneers 67.3
# finals (add lines like  packers 24, rams 17  here)
packers 13, rams 26
bears 39, lions 35
eagles 39, cowboys 38
chiefs 10, bills 13
broncos 5, steelers 27
saints 9, bengals 19
giants 34, colts 30
jets 23, dolphins 12
falcons 14, vikings 28
titans 20, jaguars 37
ravens 23, texans 26
patriots 35, chargers 10
commanders 27, cardinals 17
seahawks 17, 49ers 20
raiders 16, browns 13
panthers 38, buccaneers 20

# ---------- Week 13 ----------
WEEK 13
rams 53.7
falcons 19.2
bears 47
browns 12.8
saints 35.6
giants 25.4
titans 36.6
buccaneers 75.5
cardinals 36.6
broncos 93.3
vikings 68
patriots 17.3
steelers 52.3
seahawks 58.3
# finals (add lines like  packers 24, rams 17  here)
chiefs 17, rams 10
commanders 20, titans 27
chargers 12, buccaneers 20
49ers 33, giants 23
lions 20, falcons 12
jaguars 9, bears 27
packers 33, saints 20
bengals 10, browns 27
eagles 38, cardinals 39
dolphins 10, broncos 41
panthers 17, vikings 30
bills 24, patriots 26
texans 10, steelers 13
cowboys 10, seahawks 36

# ---------- Week 14 ----------
WEEK 14
patriots 27.1
ravens 38.1
panthers 61.4
browns 45.0
lions 86.4
dolphins 12.9
jets 30.1
eagles 45
commanders 36.5
raiders 36.8
bengals 47.2
seahawks 75.1
49ers 62.4
packers 37.5
jaguars 65.8
# finals (add lines like  packers 24, rams 17  here)
vikings 10, patriots 9
colts 27, eagles 0
titans 24, lions 31
falcons 13, browns 27
chiefs 20, bengals 30
texans 19, commanders 22
saints 35, panthers 52
bears 29, dolphins 23
broncos 24, jets 22
buccaneers 33, ravens 32
chargers 41, raiders 18
rams 12, 49ers 27
giants 10, seahawks 38
bills 40, packers 37
steelers 9, jaguars 27

# ---------- Week 15 ----------
WEEK 15
chargers 17.3
eagles 19.2
bills 62.9
panthers 29.8
packers 86.5
texans 45.7
giants 62.8
titans 41.3
steelers 74.6
buccaneers 71.3
commanders 68.2
cardinals 48.5
raiders 18.1
rams 67.7
vikings 49
chiefs 89.3
# finals (add lines like  packers 24, rams 17  here)
49ers 31, chargers 21
seahawks 25, eagles 17
bears 28, bills 34
dolphins 7, packers 28
browns 13, giants 21
falcons 22, commanders 21
colts 14, titans 20
bengals 20, panthers 45
jaguars 16, texans 10
saints 32, buccaneers 20
ravens 13, steelers 13
jets 35, cardinals 14
broncos 31, raiders 30
cowboys 23, rams 30
lions 27, vikings 24
patriots 23, chiefs 20

# ---------- Week 16 ----------
WEEK 16
eagles 22.3
bears 63.5
broncos 40.5
seahawks 45.9
ravens 51.7
dolphins 41.7
saints 75.7
jets 51.4
raiders 46.4
chiefs 39.2
cowboys 36.9
lions 76.3
falcons 24.8
colts 26.2
vikings 69.2
steelers 33.6
# finals (add lines like  packers 24, rams 17  here)
texans 17, eagles 13
packers 19, bears 21
bills 24, broncos 20
rams 13, seahawks 20
bengals 41, colts 23
commanders 17, vikings 10
patriots 0, jets 34
buccaneers 26, falcons 9
cardinals 16, saints 41
chargers 22, dolphins 20
panthers 16, steelers 6
browns 20, ravens 23
titans 10, raiders 16
49ers 9, chiefs 20
jaguars 30, cowboys 24
giants 10, lions 17

# ---------- Week 17 ----------
WEEK 17
bengals 76.8
falcons 43.6
panthers 34.8
browns 51.7
cowboys 66.3
jaguars 81.4
dolphins 13.2
patriots 41.8
jets 35.3
titans 54.8
chargers 23.4
buccaneers 36.7
cardinals 41.2
bears 57.2
49ers 95.9
packers 58.2
# finals (add lines like  packers 24, rams 17  here)
ravens 30, bengals 37

# ---------- Week 18 ----------
WEEK 18
bills 86.2
panthers 80
bengals 80.5
colts 20.9
cardinals 3.7
broncos 73.4
packers 51.4
texans 78.1
chiefs 91.3
vikings 44
saints 34.5
patriots 72.8
giants 75.6
rams 52.7
ravens 54.8
commanders 42.8
# finals (add lines like  packers 24, rams 17  here)
`;

/* (leave this line alone) */
if (typeof module !== 'undefined' && module.exports) module.exports = UPDATES;
