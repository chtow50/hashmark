-- Week 13 Saturday FINALs (Nightly FINAL Stamp, 2026-11-29 ~1:20 AM CT).
-- Source: ESPN scoreboard, STATUS_FINAL.
-- Scores and status only — kickoff, TV, Vegas, and HX unchanged.
-- Exact home/away orientation only (no reversed-order match).
-- Not stamped: Sacramento State @ Hawai'i (still in progress at run time).
-- Do not put ESPN event digits in this header: parseSqlStampsForWeek would
-- overwrite the 0111 kick/TV/Vegas on the same card.

-- Louisville Cardinals @ Kentucky Wildcats — Kentucky Wildcats 24, Louisville Cardinals 21 (home is kentucky).
update games g
set status = 'final',
    home_score = 24,
    away_score = 21
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'kentucky' and a.slug = 'louisville';

-- Boston College Eagles @ Miami Hurricanes — Miami Hurricanes 45, Boston College Eagles 11 (home is miami).
update games g
set status = 'final',
    home_score = 45,
    away_score = 11
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'miami' and a.slug = 'boston-college';

-- NC State Wolfpack @ North Carolina Tar Heels — North Carolina Tar Heels 35, NC State Wolfpack 6 (home is north-carolina).
update games g
set status = 'final',
    home_score = 35,
    away_score = 6
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'north-carolina' and a.slug = 'nc-state';

-- Notre Dame Fighting Irish @ Syracuse Orange — Notre Dame Fighting Irish 52, Syracuse Orange 17 (home is syracuse).
update games g
set status = 'final',
    home_score = 17,
    away_score = 52
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'syracuse' and a.slug = 'notre-dame';

-- Michigan Wolverines @ Ohio State Buckeyes — Ohio State Buckeyes 45, Michigan Wolverines 0 (home is ohio-state).
update games g
set status = 'final',
    home_score = 45,
    away_score = 0
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'ohio-state' and a.slug = 'michigan';

-- UConn Huskies @ Wyoming Cowboys — UConn Huskies 17, Wyoming Cowboys 10 (home is wyoming).
update games g
set status = 'final',
    home_score = 10,
    away_score = 17
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'wyoming' and a.slug = 'uconn';

-- Navy Midshipmen @ Charlotte 49ers — Navy Midshipmen 28, Charlotte 49ers 26 (home is charlotte).
update games g
set status = 'final',
    home_score = 26,
    away_score = 28
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'charlotte' and a.slug = 'navy';

-- Central Michigan Chippewas @ Ball State Cardinals — Central Michigan Chippewas 17, Ball State Cardinals 10 (home is ball-state).
update games g
set status = 'final',
    home_score = 10,
    away_score = 17
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'ball-state' and a.slug = 'central-michigan';

-- Louisiana Tech Bulldogs @ Georgia Southern Eagles — Georgia Southern Eagles 41, Louisiana Tech Bulldogs 3 (home is georgia-southern).
update games g
set status = 'final',
    home_score = 41,
    away_score = 3
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'georgia-southern' and a.slug = 'louisiana-tech';

-- Illinois Fighting Illini @ Northwestern Wildcats — Northwestern Wildcats 31, Illinois Fighting Illini 17 (home is northwestern).
update games g
set status = 'final',
    home_score = 31,
    away_score = 17
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'northwestern' and a.slug = 'illinois';

-- LSU Tigers @ Arkansas Razorbacks — LSU Tigers 25, Arkansas Razorbacks 10 (home is arkansas).
update games g
set status = 'final',
    home_score = 10,
    away_score = 25
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'arkansas' and a.slug = 'lsu';

-- Florida Atlantic Owls @ East Carolina Pirates — Florida Atlantic Owls 42, East Carolina Pirates 16 (home is east-carolina).
update games g
set status = 'final',
    home_score = 16,
    away_score = 42
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'east-carolina' and a.slug = 'florida-atlantic';

-- Kennesaw State Owls @ Western Kentucky Hilltoppers — Kennesaw State Owls 35, Western Kentucky Hilltoppers 31 (home is western-kentucky).
update games g
set status = 'final',
    home_score = 31,
    away_score = 35
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'western-kentucky' and a.slug = 'kennesaw-state';

-- Marshall Thundering Herd @ UL Monroe Warhawks — Marshall Thundering Herd 27, UL Monroe Warhawks 17 (home is ul-monroe).
update games g
set status = 'final',
    home_score = 17,
    away_score = 27
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'ul-monroe' and a.slug = 'marshall';

-- Southern Miss Golden Eagles @ Old Dominion Monarchs — Southern Miss Golden Eagles 27, Old Dominion Monarchs 10 (home is old-dominion).
update games g
set status = 'final',
    home_score = 10,
    away_score = 27
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'old-dominion' and a.slug = 'southern-miss';

-- UCF Knights @ Colorado Buffaloes — Colorado Buffaloes 47, UCF Knights 28 (home is colorado).
update games g
set status = 'final',
    home_score = 47,
    away_score = 28
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'colorado' and a.slug = 'ucf';

-- Kansas State Wildcats @ Iowa State Cyclones — Iowa State Cyclones 38, Kansas State Wildcats 20 (home is iowa-state).
update games g
set status = 'final',
    home_score = 38,
    away_score = 20
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'iowa-state' and a.slug = 'kansas-state';

-- Army Black Knights @ Rice Owls — Army Black Knights 35, Rice Owls 17 (home is rice).
update games g
set status = 'final',
    home_score = 17,
    away_score = 35
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'rice' and a.slug = 'army';

-- Coastal Carolina Chanticleers @ James Madison Dukes — James Madison Dukes 66, Coastal Carolina Chanticleers 10 (home is james-madison).
update games g
set status = 'final',
    home_score = 66,
    away_score = 10
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'james-madison' and a.slug = 'coastal-carolina';

-- Louisiana Ragin' Cajuns @ Georgia State Panthers — Louisiana Ragin' Cajuns 40, Georgia State Panthers 38 (home is georgia-state).
update games g
set status = 'final',
    home_score = 38,
    away_score = 40
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'georgia-state' and a.slug = 'louisiana';

-- Liberty Flames @ Missouri State Bears — Liberty Flames 52, Missouri State Bears 29 (home is missouri-state).
update games g
set status = 'final',
    home_score = 29,
    away_score = 52
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'missouri-state' and a.slug = 'liberty';

-- Sam Houston Bearkats @ Florida International Panthers — Florida International Panthers 28, Sam Houston Bearkats 16 (home is fiu).
update games g
set status = 'final',
    home_score = 28,
    away_score = 16
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'fiu' and a.slug = 'sam-houston';

-- New Mexico State Aggies @ Middle Tennessee Blue Raiders — Middle Tennessee Blue Raiders 49, New Mexico State Aggies 35 (home is middle-tennessee).
update games g
set status = 'final',
    home_score = 49,
    away_score = 35
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'middle-tennessee' and a.slug = 'new-mexico-state';

-- South Carolina Gamecocks @ Clemson Tigers — Clemson Tigers 21, South Carolina Gamecocks 17 (home is clemson).
update games g
set status = 'final',
    home_score = 21,
    away_score = 17
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'clemson' and a.slug = 'south-carolina';

-- Virginia Cavaliers @ Virginia Tech Hokies — Virginia Cavaliers 37, Virginia Tech Hokies 13 (home is virginia-tech).
update games g
set status = 'final',
    home_score = 13,
    away_score = 37
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'virginia-tech' and a.slug = 'virginia';

-- Troy Trojans @ Arkansas State Red Wolves — Arkansas State Red Wolves 21, Troy Trojans 7 (home is arkansas-state).
update games g
set status = 'final',
    home_score = 21,
    away_score = 7
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'arkansas-state' and a.slug = 'troy';

-- Georgia Tech Yellow Jackets @ Georgia Bulldogs — Georgia Bulldogs 63, Georgia Tech Yellow Jackets 0 (home is georgia).
update games g
set status = 'final',
    home_score = 63,
    away_score = 0
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'georgia' and a.slug = 'georgia-tech';

-- Cincinnati Bearcats @ BYU Cougars — BYU Cougars 42, Cincinnati Bearcats 10 (home is byu).
update games g
set status = 'final',
    home_score = 42,
    away_score = 10
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'byu' and a.slug = 'cincinnati';

-- Duke Blue Devils @ Wake Forest Demon Deacons — Wake Forest Demon Deacons 31, Duke Blue Devils 7 (home is wake-forest).
update games g
set status = 'final',
    home_score = 31,
    away_score = 7
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'wake-forest' and a.slug = 'duke';

-- SMU Mustangs @ Stanford Cardinal — Stanford Cardinal 35, SMU Mustangs 34 (home is stanford).
update games g
set status = 'final',
    home_score = 35,
    away_score = 34
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'stanford' and a.slug = 'smu';

-- Penn State Nittany Lions @ Maryland Terrapins — Penn State Nittany Lions 27, Maryland Terrapins 26 (home is maryland).
update games g
set status = 'final',
    home_score = 26,
    away_score = 27
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'maryland' and a.slug = 'penn-state';

-- USC Trojans @ UCLA Bruins — USC Trojans 45, UCLA Bruins 10 (home is ucla).
update games g
set status = 'final',
    home_score = 10,
    away_score = 45
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'ucla' and a.slug = 'usc';

-- Tulane Green Wave @ South Florida Bulls — South Florida Bulls 34, Tulane Green Wave 24 (home is usf).
update games g
set status = 'final',
    home_score = 34,
    away_score = 24
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'usf' and a.slug = 'tulane';

-- UTEP Miners @ Northern Illinois Huskies — Northern Illinois Huskies 31, UTEP Miners 24 (home is northern-illinois).
update games g
set status = 'final',
    home_score = 31,
    away_score = 24
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'northern-illinois' and a.slug = 'utep';

-- Massachusetts Minutemen @ Bowling Green Falcons — Massachusetts Minutemen 16, Bowling Green Falcons 13 (home is bowling-green).
update games g
set status = 'final',
    home_score = 13,
    away_score = 16
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'bowling-green' and a.slug = 'massachusetts';

-- Jacksonville State Gamecocks @ Delaware Blue Hens — Jacksonville State Gamecocks 28, Delaware Blue Hens 14 (home is delaware).
update games g
set status = 'final',
    home_score = 14,
    away_score = 28
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'delaware' and a.slug = 'jacksonville-state';

-- UAB Blazers @ North Texas Mean Green — North Texas Mean Green 23, UAB Blazers 8 (home is north-texas).
update games g
set status = 'final',
    home_score = 23,
    away_score = 8
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'north-texas' and a.slug = 'uab';

-- Oklahoma Sooners @ Missouri Tigers — Oklahoma Sooners 34, Missouri Tigers 31 (home is missouri).
update games g
set status = 'final',
    home_score = 31,
    away_score = 34
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'missouri' and a.slug = 'oklahoma';

-- Michigan State Spartans @ Rutgers Scarlet Knights — Michigan State Spartans 25, Rutgers Scarlet Knights 21 (home is rutgers).
update games g
set status = 'final',
    home_score = 21,
    away_score = 25
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'rutgers' and a.slug = 'michigan-state';

-- Kansas Jayhawks @ Oklahoma State Cowboys — Oklahoma State Cowboys 49, Kansas Jayhawks 47 (home is oklahoma-state).
update games g
set status = 'final',
    home_score = 49,
    away_score = 47
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'oklahoma-state' and a.slug = 'kansas';

-- Tennessee Volunteers @ Vanderbilt Commodores — Tennessee Volunteers 26, Vanderbilt Commodores 12 (home is vanderbilt).
update games g
set status = 'final',
    home_score = 12,
    away_score = 26
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'vanderbilt' and a.slug = 'tennessee';

-- Purdue Boilermakers @ Indiana Hoosiers — Indiana Hoosiers 41, Purdue Boilermakers 14 (home is indiana).
update games g
set status = 'final',
    home_score = 41,
    away_score = 14
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'indiana' and a.slug = 'purdue';

-- Auburn Tigers @ Alabama Crimson Tide — Auburn Tigers 30, Alabama Crimson Tide 23 (home is alabama).
update games g
set status = 'final',
    home_score = 23,
    away_score = 30
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'alabama' and a.slug = 'auburn';

-- Pittsburgh Panthers @ California Golden Bears — California Golden Bears 41, Pittsburgh Panthers 17 (home is california).
update games g
set status = 'final',
    home_score = 41,
    away_score = 17
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'california' and a.slug = 'pittsburgh';

-- Washington Huskies @ Oregon Ducks — Washington Huskies 33, Oregon Ducks 27 (home is oregon).
update games g
set status = 'final',
    home_score = 27,
    away_score = 33
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'oregon' and a.slug = 'washington';

-- Arizona State Sun Devils @ Arizona Wildcats — Arizona Wildcats 42, Arizona State Sun Devils 21 (home is arizona).
update games g
set status = 'final',
    home_score = 42,
    away_score = 21
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'arizona' and a.slug = 'arizona-state';

-- Nevada Wolf Pack @ UNLV Rebels — UNLV Rebels 34, Nevada Wolf Pack 14 (home is unlv).
update games g
set status = 'final',
    home_score = 34,
    away_score = 14
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'unlv' and a.slug = 'nevada';

-- Baylor Bears @ Houston Cougars — Houston Cougars 30, Baylor Bears 27 (home is houston).
update games g
set status = 'final',
    home_score = 30,
    away_score = 27
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'houston' and a.slug = 'baylor';
