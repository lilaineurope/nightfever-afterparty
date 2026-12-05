// Pictures behind the places and nights out on the AFTERPARTY guest pages (baseline, Lisa 5 Dec 2026, 00:08: "look for
// pictures, logos etc to add to background of all visible places"). Keyed by the place's or event's A–Z slug. Free
// pictures only (public domain, CC or the owner's permission), never paid, never Bill Bernstein; each one goes to the
// archive and the sources sheet, and its credit shows on the box. Events can use EVENT_COVERS (src/data/event-covers.ts).
// Places without one keep the plain street sign or card.

import aidsCrisis from "@/assets/place-pictures/aids-crisis.webp";
import newYorkUniversity from "@/assets/place-pictures/new-york-university.webp";
import img14thStreet from "@/assets/place-pictures/14th-street.webp";
import fashionInstituteOfTechnology from "@/assets/place-pictures/fashion-institute-of-technology.webp";
import hotelChelsea from "@/assets/place-pictures/hotel-chelsea.webp";
import timesSquare from "@/assets/place-pictures/times-square.webp";
import parsonsSchoolOfDesign from "@/assets/place-pictures/parsons-school-of-design.webp";
import piers from "@/assets/place-pictures/piers.webp";
import vogueBallsBallroomScene from "@/assets/place-pictures/vogue-balls-ballroom-scene.webp";
import covid19Pandemic from "@/assets/place-pictures/covid-19-pandemic.webp";
import schoolOfVisualArts from "@/assets/place-pictures/school-of-visual-arts.webp";
import unionSquare from "@/assets/place-pictures/union-square.webp";
import avenueA from "@/assets/place-pictures/avenue-a.webp";
import bleeckerStreet from "@/assets/place-pictures/bleecker-street.webp";
import stMarksPlace from "@/assets/place-pictures/st-marks-place.webp";
import broadway from "@/assets/place-pictures/broadway.webp";
import columbiaUniversity from "@/assets/place-pictures/columbia-university.webp";
import continentalBaths from "@/assets/place-pictures/continental-baths.webp";
import metropolitanMuseumOfArt from "@/assets/place-pictures/metropolitan-museum-of-art.webp";
import riverbankWest from "@/assets/place-pictures/riverbank-west.webp";
import stonewallRiots from "@/assets/place-pictures/stonewall-riots.webp";
import tompkinsSquarePark from "@/assets/place-pictures/tompkins-square-park.webp";
import trumpTower from "@/assets/place-pictures/trump-tower.webp";
import avenueB from "@/assets/place-pictures/avenue-b.webp";
import avenueC from "@/assets/place-pictures/avenue-c.webp";
import berlinWall from "@/assets/place-pictures/berlin-wall.webp";
import brooklynAcademyOfMusic from "@/assets/place-pictures/brooklyn-academy-of-music.webp";
import centralPark from "@/assets/place-pictures/central-park.webp";
import christopherStreet from "@/assets/place-pictures/christopher-street.webp";
import crosbyStreet from "@/assets/place-pictures/crosby-street.webp";
import empireStateBuilding from "@/assets/place-pictures/empire-state-building.webp";
import fashionWeek from "@/assets/place-pictures/fashion-week.webp";
import fifthAvenue from "@/assets/place-pictures/fifth-avenue.webp";
import firstAvenue from "@/assets/place-pictures/first-avenue.webp";
import hotel17 from "@/assets/place-pictures/hotel-17.webp";
import hyattHouse from "@/assets/place-pictures/hyatt-house.webp";
import knottSBerryFarm from "@/assets/place-pictures/knott-s-berry-farm.webp";
import lacma from "@/assets/place-pictures/lacma.webp";
import madisonSquareGarden from "@/assets/place-pictures/madison-square-garden.webp";
import maritimeHotel from "@/assets/place-pictures/maritime-hotel.webp";
import museumOfModernArt from "@/assets/place-pictures/museum-of-modern-art.webp";
import parkAvenue from "@/assets/place-pictures/park-avenue.webp";
import radioCityMusicHall from "@/assets/place-pictures/radio-city-music-hall.webp";
import rikersIsland from "@/assets/place-pictures/rikers-island.webp";
import seventhAvenue from "@/assets/place-pictures/seventh-avenue.webp";
import sixthAvenue from "@/assets/place-pictures/sixth-avenue.webp";
import sunsetStrip from "@/assets/place-pictures/sunset-strip.webp";
import ansonia from "@/assets/place-pictures/ansonia.webp";
import universityOfPennsylvania from "@/assets/place-pictures/university-of-pennsylvania.webp";
import wallStreet from "@/assets/place-pictures/wall-street.webp";
import williamsburgBridge from "@/assets/place-pictures/williamsburg-bridge.webp";
import worldsEnd from "@/assets/place-pictures/worlds-end.webp";
import img10thStreet from "@/assets/place-pictures/10th-street.webp";
import img13thStreet from "@/assets/place-pictures/13th-street.webp";
import img42ndStreet from "@/assets/place-pictures/42nd-street.webp";
import img53rdStreet from "@/assets/place-pictures/53rd-street.webp";
import img72ndStreetAndYorkAvenue from "@/assets/place-pictures/72nd-street-and-york-avenue.webp";
import americanAcademyOfDramaticArts from "@/assets/place-pictures/american-academy-of-dramatic-arts.webp";
import vietnamWarProtests from "@/assets/place-pictures/vietnam-war-protests.webp";
import voguing from "@/assets/place-pictures/voguing.webp";
import rupaulSDragcon from "@/assets/place-pictures/rupaul-s-dragcon.webp";
import academyAwards from "@/assets/place-pictures/academy-awards.webp";
import img1845MasqueradeLaw from "@/assets/place-pictures/1845-masquerade-law.webp";
import andyWarholSMemorial from "@/assets/place-pictures/andy-warhol-s-memorial.webp";
// Nights out at a club reuse that club's own pictures (club-heads.ts).
import areaInvite from "@/assets/club-heads/area-ticket.webp";
import s54Pass from "@/assets/club-heads/studio-54-pass.webp";

export type PlacePicture = {
  src: string;
  /** CSS background-position, e.g. "center 30%". */
  pos?: string;
  /** Shown on hover: photographer / owner and licence, e.g. "Photo: Jim Henderson, CC0 (Wikimedia Commons)". */
  credit: string;
  /** Where the picture came from. */
  href?: string;
  /** A logo on white instead of a photo: drawn smaller, whole, on the right of the box. */
  logo?: boolean;
};

export const PLACE_PICTURES: Record<string, PlacePicture> = {
  "aids-crisis": {
    src: aidsCrisis,
    pos: "center 60%",
    credit: "Photo: Bluerasberry, CC BY-SA 3.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:AIDS_Quilt_at_2012_International_AIDS_Conference.JPG",
  },
  "new-york-university": {
    src: newYorkUniversity,
    pos: "center 40%",
    credit: "Photo: Eden, Janine and Jim, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Bobst_Library_-_48705212442.jpg",
  },
  "14th-street": {
    src: img14thStreet,
    pos: "center 55%",
    credit: "Photo: Leifern, CC BY-SA 2.5 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:NYC_14th_Street_looking_west_12_2005.jpg",
  },
  "fashion-institute-of-technology": {
    src: fashionInstituteOfTechnology,
    pos: "center 55%",
    credit: "Photo: Beyond My Ken, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:FIT_Marvin_Feldman_Center_from_east.jpg",
  },
  "hotel-chelsea": {
    src: hotelChelsea,
    pos: "center 45%",
    credit: "Photo: Berenice Abbott (NYPL), public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Chelsea_Hotel,_222_West_23rd_Street,_Manhattan_(NYPL_b13668355-482725).jpg",
  },
  "times-square": {
    src: timesSquare,
    pos: "center 40%",
    credit: "Photo: Gerd Eichmann, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:New_York-54-Times_Square-1980-gje.jpg",
  },
  "parsons-school-of-design": {
    src: parsonsSchoolOfDesign,
    pos: "center 30%",
    credit: "Photo: Benoît Prieur, CC0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:NYC_Parsons_School.JPG",
  },
  "piers": {
    src: piers,
    pos: "center 55%",
    credit: "Photo: Joe Mabel, CC BY-SA 3.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Christopher_Street_Pier_from_Hudson_01_(9434691647).jpg",
  },
  "vogue-balls-ballroom-scene": {
    src: vogueBallsBallroomScene,
    pos: "center 65%",
    credit: "Photo: Shikeishu, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Drag_on_Ball_-_Voguing_Ball_in_Berlin_2018_-_1.jpg",
  },
  "covid-19-pandemic": {
    src: covid19Pandemic,
    pos: "center 60%",
    credit: "Photo: Aaron Barlow, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Times_Square_empty.jpg",
  },
  "school-of-visual-arts": {
    src: schoolOfVisualArts,
    pos: "center 75%",
    credit: "Photo: Nightscream, CC BY-SA 2.5 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:SVAMainBldg2.jpg",
  },
  "union-square": {
    src: unionSquare,
    pos: "center 60%",
    credit: "Photo: Chensiyuan, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:1_new_york_city_union_square_2010.JPG",
  },
  "avenue-a": {
    src: avenueA,
    pos: "center 70%",
    credit: "Photo: Kidfly182, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Avenue_A_East_Village.jpg",
  },
  "bleecker-street": {
    src: bleeckerStreet,
    pos: "center 35%",
    credit: "Photo: Rhododendrites, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:John%27s_of_Bleecker_Street_exterior_(01525).jpg",
  },
  "st-marks-place": {
    src: stMarksPlace,
    pos: "center 60%",
    credit: "Photo: Eden, Janine and Jim, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:St._Marks_Place_(51231547719).jpg",
  },
  "broadway": {
    src: broadway,
    pos: "center 65%",
    credit: "Photo: Editor5432, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Lena-Horne-Broadway-Theatre-Marquee.jpg",
  },
  "columbia-university": {
    src: columbiaUniversity,
    pos: "center 45%",
    credit: "Photo: Ad Meskens, CC BY-SA 3.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Low_Memorial_Library_Columbia_University_College_Walk_Court_Yard_05.jpg",
  },
  "continental-baths": {
    src: continentalBaths,
    pos: "center 40%",
    credit: "Photo: Detroit Publishing Co. (Library of Congress), public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Ansonia_apartments_LC-D4-17421.jpg",
  },
  "metropolitan-museum-of-art": {
    src: metropolitanMuseumOfArt,
    pos: "center 45%",
    credit: "Photo: Epicgenius, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:5_Av_Apr_2023_26.jpg",
  },
  "riverbank-west": {
    src: riverbankWest,
    pos: "center 45%",
    credit: "Photo: Mike Peel, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:At_New_York_City_2023_091.jpg",
  },
  "stonewall-riots": {
    src: stonewallRiots,
    pos: "center 30%",
    credit: "Photo: Rhododendrites, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Stonewall_Inn_6_pride_weekend_2016.jpg",
  },
  "tompkins-square-park": {
    src: tompkinsSquarePark,
    pos: "center 55%",
    credit: "Photo: David Shankbone, CC BY-SA 3.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Tompkins_Square_Park_snow_by_David_Shankbone.jpg",
  },
  "trump-tower": {
    src: trumpTower,
    pos: "center 40%",
    credit: "Photo: Epicgenius, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:5_Av_Trump_Tower_Feb_2017_4.jpg",
  },
  "avenue-b": {
    src: avenueB,
    pos: "center 55%",
    credit: "Photo: Eden, Janine and Jim, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:7th_%26_B_(50549395197).jpg",
  },
  "avenue-c": {
    src: avenueC,
    pos: "center 45%",
    credit: "Photo: Rtd2101, public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:July25th_008.jpg",
  },
  "berlin-wall": {
    src: berlinWall,
    pos: "center 50%",
    credit: "Photo: Nancy Wong, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Berlin_Wall_graffiti_1986.jpg",
  },
  "brooklyn-academy-of-music": {
    src: brooklynAcademyOfMusic,
    pos: "center 50%",
    credit: "Photo: Ajay Suresh, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Brooklyn_Academy_of_Music_(BAM)_(48228024996).jpg",
  },
  "central-park": {
    src: centralPark,
    pos: "center 60%",
    credit: "Photo: Gerd Eichmann, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:New_York-Central_Park-10-1980-gje.jpg",
  },
  "christopher-street": {
    src: christopherStreet,
    pos: "center 45%",
    credit: "Photo: Kidfly182, CC BY 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Christopher_Street_Sign_002.jpg",
  },
  "crosby-street": {
    src: crosbyStreet,
    pos: "center 55%",
    credit: "Photo: Polibil, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Crosby_St_(DSC04407).jpg",
  },
  "empire-state-building": {
    src: empireStateBuilding,
    pos: "center 35%",
    credit: "Photo: Carol M. Highsmith, public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Empire_State_Building_at_night.jpg",
  },
  "fashion-week": {
    src: fashionWeek,
    pos: "center 45%",
    credit: "Photo: DARREN ST0NE, CC BY-SA 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Runway-LG_Fashion_Week_(6256103581).jpg",
  },
  "fifth-avenue": {
    src: fifthAvenue,
    pos: "center 55%",
    credit: "Photo: Dough4872, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Fifth_Avenue_looking_north_from_51st_Street_Manhattan.jpeg",
  },
  "first-avenue": {
    src: firstAvenue,
    pos: "center 55%",
    credit: "Photo: Kidfly182, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:First_Avenue_East_Village_001.jpg",
  },
  "hotel-17": {
    src: hotel17,
    pos: "center 40%",
    credit: "Photo: Beyond My Ken, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Hotel_17_225_East_17th_Street.jpg",
  },
  "hyatt-house": {
    src: hyattHouse,
    pos: "center 40%",
    credit: "Photo: Minnaert, CC BY-SA 3.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Andaz_WestHollywood2.JPG",
  },
  "knott-s-berry-farm": {
    src: knottSBerryFarm,
    pos: "center 50%",
    credit: "Photo: Orange County Archives, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Knott%27s_Bear-y_Tales_Ride_exterior.jpg",
  },
  "lacma": {
    src: lacma,
    pos: "center 45%",
    credit: "Photo: GeorgeLouis, CC BY-SA 3.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Los_Angeles_County_Museum_of_Art_on_Wilshire_Boulevard,_1965.jpg",
  },
  "madison-square-garden": {
    src: madisonSquareGarden,
    pos: "center 50%",
    credit: "Photo: Ajay Suresh, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Madison_Square_Garden_(MSG)_-_Full_(48124330357).jpg",
  },
  "maritime-hotel": {
    src: maritimeHotel,
    pos: "center 45%",
    credit: "Photo: Dan DeLuca, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Maritime-hotel_(3364581329).jpg",
  },
  "museum-of-modern-art": {
    src: museumOfModernArt,
    pos: "center 50%",
    credit: "Photo: Wikipedia Loves Art participant The_Grotto, CC BY-SA 2.5 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:WLA_filmlinc_MOMA_4.jpg",
  },
  "park-avenue": {
    src: parkAvenue,
    pos: "center 50%",
    credit: "Photo: Sérgio Valle Duarte, CC BY 3.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:New_York_day,_1989.tif",
  },
  "radio-city-music-hall": {
    src: radioCityMusicHall,
    pos: "center 70%",
    credit: "Photo: Suicasmo, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Exterior_of_Radio_City_Music_Hall_20170313.jpg",
  },
  "rikers-island": {
    src: rikersIsland,
    pos: "center 50%",
    credit: "Photo: Cdogsimmons, public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Rikers_Island_from_the_air.JPG",
  },
  "seventh-avenue": {
    src: seventhAvenue,
    pos: "center 50%",
    credit: "Photo: Dan McCoy (National Archives), public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:MANHATTAN%27S_GARMENT_DISTRICT_ON_SEVENTH_AVENUE_-_NARA_-_549850.jpg",
  },
  "sixth-avenue": {
    src: sixthAvenue,
    pos: "center 45%",
    credit: "Photo: Tomwsulcer, CC0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Manhattan_street_scene_on_Sixth_Avenue_near_Jefferson_Market_Library.jpg",
  },
  "sunset-strip": {
    src: sunsetStrip,
    pos: "center 50%",
    credit: "Photo: Los Angeles Times (UCLA Library), CC BY 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Sunset_Strip_in_Hollywood,_1975.jpg",
  },
  "ansonia": {
    src: ansonia,
    pos: "center 35%",
    credit: "Photo: Jim.henderson, CC0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Ansonia_Bwy_74_jeh.jpg",
  },
  "university-of-pennsylvania": {
    src: universityOfPennsylvania,
    pos: "center 45%",
    credit: "Photo: Smallbones, CC0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:College_Hall,_University_of_Pennsylvania,_2010.jpg",
  },
  "wall-street": {
    src: wallStreet,
    pos: "center 60%",
    credit: "Photo: Vitold Muratov, CC BY-SA 3.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Trinity_church_as_seen_from_Wall_street.jpg",
  },
  "williamsburg-bridge": {
    src: williamsburgBridge,
    pos: "center 50%",
    credit: "Photo: Ermell, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:View_from_a_Helicopter-1983-19831013-RM-154606.jpg",
  },
  "worlds-end": {
    src: worldsEnd,
    pos: "center 40%",
    credit: "Photo: Mark Ahsmann, CC BY-SA 3.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Clock_on_World%27s_End_shop_of_Vivienne_Westwood_4_June_2011.jpg",
  },
  "10th-street": {
    src: img10thStreet,
    pos: "center 50%",
    credit: "Photo: Epicgenius, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:East_Village_Sep_2026_35.jpg",
  },
  "13th-street": {
    src: img13thStreet,
    pos: "center 45%",
    credit: "Photo: Beyond My Ken, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:208_West_13th_Street_from_west.jpg",
  },
  "42nd-street": {
    src: img42ndStreet,
    pos: "center 40%",
    credit: "Photo: Dan McCoy (National Archives), public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:42nd_Street,_just_west_of_Seventh_Avenue,_New_York._-_NARA_-_554297.jpg",
  },
  "53rd-street": {
    src: img53rdStreet,
    pos: "center 55%",
    credit: "Photo: Tdorante10, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:53rd_St_8th_Av_td_(2019-06-14)_04.jpg",
  },
  "72nd-street-and-york-avenue": {
    src: img72ndStreetAndYorkAvenue,
    pos: "center 55%",
    credit: "Photo: Jim.henderson, public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:York_Avenue_from_high_above_59th_St_jeh.jpg",
  },
  "american-academy-of-dramatic-arts": {
    src: americanAcademyOfDramaticArts,
    pos: "center 50%",
    credit: "Photo: Epicgenius, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Madison_Av_May_2023_146.jpg",
  },
  "vietnam-war-protests": {
    src: vietnamWarProtests,
    pos: "center 35%",
    credit: "Photo: Frank Wolfe (LBJ Library), public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Vietnam_War_protestors_at_the_March_on_the_Pentagon.jpg",
  },
  "voguing": {
    src: voguing,
    pos: "center 60%",
    credit: "Photo: Ana Karenina, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Voguing_CDMX.jpg",
  },
  "rupaul-s-dragcon": {
    src: rupaulSDragcon,
    pos: "center 40%",
    credit: "Photo: Patrick Finnegan, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:DSC06015_(36979919670).jpg",
  },
  "academy-awards": {
    src: academyAwards,
    pos: "center 35%",
    credit: "Photo: Alan Light, CC BY 2.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Oscar_(2086730428).jpg",
  },
  "1845-masquerade-law": {
    src: img1845MasqueradeLaw,
    pos: "center 40%",
    credit: "Photo: Mary Earley (WPA mural study), public domain (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Down_Rent_War,_Around_1845_(mural_study,_Delhi,_NY_post_office).jpg",
  },
  "andy-warhol-s-memorial": {
    src: andyWarholSMemorial,
    pos: "center 40%",
    credit: "Photo: Sebring12Hrs, CC BY-SA 4.0 (Wikimedia Commons)",
    href: "https://commons.wikimedia.org/wiki/File:Exterior_of_St._Patrick%27s_Cathedral_(Manhattan)_25-10-2018.jpg",
  },
  area: {
    src: areaInvite,
    pos: "center 40%",
    credit: "Area's opening invitation, On the Horizon at Night, 1983 - Gallery 98",
  },
  "studio-54-opening-night": {
    src: s54Pass,
    pos: "center",
    credit: "Studio 54 admission pass - Gallery 98",
  },
};
