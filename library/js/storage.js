(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"},
		{src:"library/images/storage_atlas_13.png", id:"storage_atlas_13"},
		{src:"library/images/storage_atlas_14.png", id:"storage_atlas_14"},
		{src:"library/images/storage_atlas_15.png", id:"storage_atlas_15"},
		{src:"library/images/storage_atlas_16.png", id:"storage_atlas_16"},
		{src:"library/images/storage_atlas_17.png", id:"storage_atlas_17"},
		{src:"library/images/storage_atlas_18.png", id:"storage_atlas_18"},
		{src:"library/images/storage_atlas_19.png", id:"storage_atlas_19"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_4", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_5", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_6", frames: [[0,572,600,600],[0,0,842,570],[602,572,590,590]]},
		{name:"storage_atlas_7", frames: [[592,0,590,590],[0,0,590,590],[0,592,590,590],[592,592,590,590]]},
		{name:"storage_atlas_8", frames: [[592,592,452,568],[0,0,590,590],[0,592,590,590],[592,0,590,590]]},
		{name:"storage_atlas_9", frames: [[352,202,267,600],[0,202,350,631],[621,202,500,300],[0,835,325,426],[0,0,1200,200],[352,804,400,400],[754,504,380,380],[754,886,380,380]]},
		{name:"storage_atlas_10", frames: [[0,169,217,600],[521,169,300,403],[0,771,300,403],[823,0,300,403],[823,405,300,403],[521,574,300,403],[823,810,300,403],[219,169,300,429],[0,0,800,167]]},
		{name:"storage_atlas_11", frames: [[0,0,300,403],[0,405,300,403],[0,810,300,403],[302,0,300,403],[604,0,300,403],[906,0,300,403],[302,405,300,403],[302,810,300,403],[604,405,300,403],[906,810,300,403],[906,405,300,403],[604,810,300,403]]},
		{name:"storage_atlas_12", frames: [[906,810,300,403],[906,405,300,403],[604,810,300,403],[604,405,300,403],[302,810,300,403],[302,405,300,403],[906,0,300,403],[604,0,300,403],[302,0,300,403],[0,810,300,403],[0,405,300,403],[0,0,300,403]]},
		{name:"storage_atlas_13", frames: [[302,0,300,403],[0,810,300,403],[0,405,300,403],[0,0,300,403],[302,810,300,403],[302,405,300,403],[906,0,300,403],[604,0,300,403],[604,692,407,285],[604,405,407,285],[604,979,460,250]]},
		{name:"storage_atlas_14", frames: [[701,0,380,260],[1083,0,201,420],[1086,422,172,384],[680,808,165,375],[1042,808,173,354],[180,381,178,591],[0,381,178,591],[302,0,397,267],[0,974,397,255],[360,269,304,247],[360,554,422,214],[784,554,300,240],[701,262,340,290],[360,770,318,200],[0,0,300,379],[847,796,193,319],[399,972,199,315]]},
		{name:"storage_atlas_15", frames: [[0,302,200,300],[0,0,200,300],[0,816,127,430],[202,0,175,298],[202,300,189,274],[383,1022,193,270],[129,1022,252,213],[129,816,266,204],[0,604,280,210],[282,576,230,210],[397,788,230,210],[578,1000,230,210],[379,0,230,210],[393,212,230,210],[611,0,230,210],[514,424,230,210],[625,212,230,210],[843,0,230,210],[629,636,230,210],[746,424,230,210],[857,212,230,210],[978,424,230,210],[861,636,230,210],[810,848,230,210],[1042,848,230,210],[810,1060,230,210],[1042,1060,230,210]]},
		{name:"storage_atlas_16", frames: [[232,636,228,202],[618,636,154,292],[462,636,154,292],[1026,636,158,279],[774,636,250,178],[0,0,230,210],[232,0,230,210],[464,0,230,210],[696,0,230,210],[928,0,230,210],[0,212,230,210],[232,212,230,210],[464,212,230,210],[696,212,230,210],[928,212,230,210],[0,424,230,210],[232,424,230,210],[464,424,230,210],[696,424,230,210],[928,424,230,210],[0,636,230,210],[774,816,240,180],[0,848,240,180],[1016,917,240,180],[242,930,240,180],[484,930,240,180],[726,998,240,180],[0,1030,240,180],[968,1099,240,180],[242,1112,240,180],[484,1112,240,180]]},
		{name:"storage_atlas_17", frames: [[853,574,190,190],[242,728,200,200],[236,1106,190,190],[1057,202,200,200],[1057,0,200,200],[0,910,198,213],[703,574,148,245],[726,182,228,187],[484,546,217,181],[444,905,220,160],[1057,404,190,190],[0,1125,234,165],[968,0,87,470],[741,821,73,479],[666,821,73,479],[428,1067,186,188],[1045,596,190,190],[853,766,190,190],[1045,788,190,190],[444,729,217,174],[200,930,217,174],[0,0,240,180],[0,182,240,180],[242,0,240,180],[0,364,240,180],[242,182,240,180],[484,0,240,180],[0,546,240,180],[242,364,240,180],[484,182,240,180],[726,0,240,180],[0,728,240,180],[242,546,240,180],[484,364,240,180],[726,371,195,201]]},
		{name:"storage_atlas_18", frames: [[453,0,180,180],[886,386,80,275],[551,946,100,191],[653,946,100,191],[663,696,100,191],[765,696,50,374],[198,524,100,246],[96,524,100,246],[193,772,100,246],[295,772,100,246],[75,180,180,180],[817,836,142,126],[1188,0,73,341],[271,0,180,180],[582,539,150,150],[0,825,191,145],[0,972,182,151],[258,339,157,150],[0,1125,156,172],[397,796,131,158],[530,796,131,148],[968,618,137,155],[817,696,134,138],[328,1020,142,161],[734,539,140,155],[1107,640,137,154],[184,1020,142,161],[300,491,128,180],[158,1183,280,80],[961,775,84,200],[1105,998,84,200],[1019,998,84,200],[933,977,84,200],[1133,796,84,200],[1047,796,84,200],[551,1191,220,80],[647,304,340,80],[0,0,73,479],[257,182,200,155],[1150,496,150,142],[75,0,194,178],[999,0,187,171],[999,173,187,132],[459,182,186,159],[96,362,160,160],[968,496,180,120],[472,956,77,259],[1246,640,40,452],[647,182,240,120],[635,0,180,180],[817,0,180,180],[989,307,150,151],[1141,343,150,151],[430,496,150,151],[430,343,150,151],[582,386,150,151],[734,386,150,151],[551,1139,380,50],[0,481,94,342]]},
		{name:"storage_atlas_19", frames: [[666,779,50,142],[0,209,75,69],[82,0,80,206],[570,262,120,120],[448,262,120,120],[326,262,120,120],[0,749,53,145],[1232,531,50,183],[967,110,120,120],[237,384,161,84],[718,786,95,62],[639,464,80,147],[1089,152,120,120],[1288,165,10,6],[105,508,90,50],[536,675,90,50],[82,208,120,120],[845,232,120,120],[967,232,120,120],[204,262,120,120],[0,280,48,48],[1052,660,100,60],[262,816,100,35],[815,786,98,37],[995,817,104,32],[364,816,88,38],[628,675,94,39],[1089,110,104,37],[164,0,117,139],[204,237,48,22],[1150,495,52,24],[816,476,95,115],[91,741,98,96],[967,354,119,121],[400,384,113,116],[0,452,103,115],[122,384,113,122],[728,611,80,124],[1089,274,120,120],[546,613,180,60],[998,598,180,60],[816,593,180,60],[364,586,180,60],[182,577,180,60],[0,569,180,60],[1020,785,220,30],[1143,817,40,40],[1150,396,50,97],[692,262,60,200],[1211,329,60,200],[515,384,60,200],[577,384,60,200],[1088,396,60,200],[754,409,60,200],[450,502,40,55],[1101,817,40,43],[1288,152,10,11],[204,141,69,94],[348,502,100,73],[1015,477,57,60],[193,639,99,100],[50,280,23,38],[754,262,31,31],[122,330,50,50],[1242,785,40,147],[1180,531,50,210],[793,110,50,297],[1185,817,40,40],[454,821,40,40],[496,821,40,40],[538,821,40,40],[580,821,40,40],[622,821,40,40],[815,825,40,40],[857,825,40,40],[75,839,40,40],[117,839,40,40],[1273,329,18,200],[55,749,18,200],[915,786,18,200],[935,786,18,200],[955,786,18,200],[975,786,18,200],[191,741,41,229],[0,330,120,120],[164,141,36,30],[164,173,36,30],[234,741,26,310],[0,631,89,116],[237,470,109,105],[845,354,120,120],[283,0,150,108],[435,0,150,108],[587,0,150,108],[739,0,150,108],[891,0,150,108],[1043,0,150,108],[1195,0,100,150],[283,110,100,150],[385,110,100,150],[487,110,100,150],[589,110,100,150],[691,110,100,150],[845,110,120,120],[913,477,100,100],[294,648,240,40],[810,660,240,40],[294,690,240,40],[810,702,240,40],[294,732,240,40],[536,737,240,40],[1052,743,240,40],[778,744,240,40],[262,774,200,40],[464,779,200,40],[1211,152,75,175],[639,384,47,50],[1015,539,47,43],[0,0,80,207],[91,639,100,100]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.again_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_for_pointer_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.back_f1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.back_f2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_4_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_5_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_6_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_7_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_8_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.balsam1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.balsam1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.balsam2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.balsam3_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.balsam3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.bg_large_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bg_small_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.bg_title_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.blesk1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.blesk2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.blinking_light_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.body4_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.body4_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.briz1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.briz1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.brush2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.brush3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.brush4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.brush_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.bubbles1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.c1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.color1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.color1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.color2_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.color2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.corner_filters_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.credits_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.curl1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.curly_locon3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.curly_locon4_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.curtain_1_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.curtain_3_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.eyebrows_v_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.eyes_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.filters_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.filters_exit_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.filters_open_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.free_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.free_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.gubka_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_front_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hanger_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.head0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.head1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero_accessory_hand_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hero_accessory_hand_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hero_accessory_hand_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero_accessory_hand_4_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero_bag1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero_bag2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero_bag3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hero_bottom1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hero_bottom2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hero_bottom3_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero_bottom4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.hero_bottom5_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.hero_bottom6_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyebrows1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyebrows2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyebrows3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyebrows4_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyebrows5_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyebrows6_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyelashes1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyelashes2_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyelashes3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyelashes4_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyelashes5_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.hero_eyelashes6_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.hero_glasses1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.hero_glasses2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.hero_glasses3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.hero_glasses4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.hero_glasses5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.hero_glasses6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.hero_hat1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.hero_hat2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.hero_hat3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.hero_hat4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.hero_hat5_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.hero_lips0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hero_lips0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hero_lips0_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hero_lips1_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero_lips2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hero_lips3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hero_lips4_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hero_lips5_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero_lips6_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero_neclare1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.hero_neclare2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.hero_rouge1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hero_rouge2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hero_rouge3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.hero_rouge4_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.hero_rouge5_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.hero_rouge6_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.hero_shadow0_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.hero_shadow1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.hero_shadow2_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.hero_shadow3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.hero_shadow4_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero_shadow5_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hero_shadow6_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes1cl_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes2cl_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes3cl_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes4cl_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes5_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes5cl_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes6_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.hero_shoes6cl_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.hero_sin_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.hero_socks1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hero_socks2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hero_socks3_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hero_socks4_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hero_socks5_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.hero_socks6_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hero_top1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.hero_top2_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.hero_top3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.hero_top4_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.hero_top5_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.hero_top6_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.hero_underwear_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hint_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.hint_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_arrow_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_de_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_es_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.indicator_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.indicator_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.instruction_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.kapla_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.lipstic1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.lipstic2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.lipstic3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.lipstic4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.lipstic5_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.lipstic6_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.location_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.location_2_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.location_2_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.location_2_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.location_2_4_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.logotype_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.lokon_curl_rap_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.lokon_straight1_rap_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.lokon_straight2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.lokon_straight3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.lower_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.mascara1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.mascara2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.mascara3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.mascara4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.mascara5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.mascara6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.milo_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.mirror_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.more_games_10_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.more_games_11_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.more_games_12_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.more_games_13_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.more_games_14_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.more_games_15_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.more_games_16_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.more_games_17_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.more_games_18_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.more_games_19_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.nav_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.next_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.pencil_new1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.pencil_new3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.pencil_new4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.pencil_new5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.pencil_new6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.pencil_new7_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.photo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.pincet_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib.pipetka_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.ployka_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.podglaz_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.podglaz_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.polotenca_1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.polotenca_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.portrait_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.prish1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.prish2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.prishedavka_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(87);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_0_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.rapunzel_fringle3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.rapunzel_fringle4_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.rapunzel_fringle5_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.rapunzel_fringle5_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.rapunzel_hairstyle44_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(88);
}).prototype = p = new cjs.Sprite();



(lib.rapunzel_hairstyle55_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(89);
}).prototype = p = new cjs.Sprite();



(lib.redirect_0_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.redirect_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.redirect_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(90);
}).prototype = p = new cjs.Sprite();



(lib.rouge1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(91);
}).prototype = p = new cjs.Sprite();



(lib.rouge2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(92);
}).prototype = p = new cjs.Sprite();



(lib.rouge3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(93);
}).prototype = p = new cjs.Sprite();



(lib.rouge4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(94);
}).prototype = p = new cjs.Sprite();



(lib.rouge5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(95);
}).prototype = p = new cjs.Sprite();



(lib.rouge6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(96);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_23_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_24_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_25_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_26_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_27_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_28_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_29_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_30_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_31_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_32_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_33_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.shadow1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.shadow2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.shadow3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.shadow4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.shadow5_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.shadow6_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.socsk_upakovka1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(97);
}).prototype = p = new cjs.Sprite();



(lib.socsk_upakovka2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(98);
}).prototype = p = new cjs.Sprite();



(lib.socsk_upakovka3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(99);
}).prototype = p = new cjs.Sprite();



(lib.socsk_upakovka4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(100);
}).prototype = p = new cjs.Sprite();



(lib.socsk_upakovka5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(101);
}).prototype = p = new cjs.Sprite();



(lib.socsk_upakovka6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(102);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(103);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(104);
}).prototype = p = new cjs.Sprite();



(lib.sponge_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.table_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.title_de_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.title_en_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.title_es_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(105);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(106);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(107);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(108);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(109);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(110);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(111);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(112);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(113);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(114);
}).prototype = p = new cjs.Sprite();



(lib.title_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.title_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.title_tr_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ton1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(115);
}).prototype = p = new cjs.Sprite();



(lib.ton2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(116);
}).prototype = p = new cjs.Sprite();



(lib.ton3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(117);
}).prototype = p = new cjs.Sprite();



(lib.ton4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(118);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(119);
}).prototype = p = new cjs.Sprite();



(lib.zakolka_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_redirect_img();
	this.instance.setTransform(-190,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-25,380,50);
p.frameBounds = [rect];


(lib.redirect_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_2_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_1_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_0_img();
	this.instance.setTransform(-200,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.redirect_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhdvAu3MAAAhdtMC7fAAAMAAABdtg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("AiVAAICVhiICWBiIiWBjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F82991").s().p("AkqAAIEqjGIErDGIkrDHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-20,60,40);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],5.8,10.1,-7.6,-13.1).s().p("AhHCHQhAgCgYgqQgXgoAdg2QAeg5BEgmQBAgmA/ACQBAACAYApQAXApgeA2QgdA4hCAnQg+Akg9AAIgGAAg");
	this.shape.setTransform(-54,-91.1,1.97,1.97);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],-2.2,5.9,3,-7.9).s().p("AgUA7QglgHgUgVQgUgVAKgXQAJgZAggMQAhgOAjAHQAlAFAUAVQATAWgJAWQgKAZggAMQgXAKgYAAQgKAAgKgBg");
	this.shape_1.setTransform(0.2,-117.4,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// graph
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#FFFFFF","rgba(255,255,255,0)"],[0,0.976],-0.8,-102.7,-0.7,33.2).s().p("AmUFDQioiGABi9QgBi9CoiGQCoiGDsAAQDtAACoCGQCnCGAAC9QAAC9inCGQioCGjtABQjsgBioiGg");
	this.shape_2.setTransform(0.5,-47.8,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// graph
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(152,172,255,0)","#BFC2FF"],[0,1],0.5,4.5,0.5,38.5).s().p("Am5B1QivitgIjzQALC0CsB/QC3CKECAAQEDAAC4iKQCph/ANiyQgJDyitCsQi4C3kDAAQkCAAi3i3g");
	this.shape_3.setTransform(0,64.1,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// graph
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["rgba(255,145,175,0)","#E023A0","rgba(205,24,144,0)"],[0,0.667,1],17,-23,0,17,-23,112.1).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_4.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// graph
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#F252BC","#F87BCE"],[0,1],0,63,0,-69).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_5.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// graph
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.2)").s().p("AvcPeQmbmaAApEQAApDGbmZQGZmbJDAAQJEAAGaGbQGZGZAAJDQAAJEmZGaQmaGZpEAAQpDAAmZmZg");
	this.shape_6.setTransform(4.7,4.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#FFCCFF"],[0,1],0,-59.9,0,60).s().p("AmoJIQgZgRgPgbQgOgeAAggIAAu7QAAggAOgeQAPgbAZgRQAZgQAdAAQAdAAAaAQILkHfQAZARAPAcQAOAcAAAfQAAAggOAcQgPAcgZARIrkHfQgaAQgdAAQgdAAgZgQg");
	this.shape.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A07FeQigAAAAihIAAl5QAAihCgAAMAp3AAAQCgAAAAChIAAF5QAAChigAAg");
	this.shape.setTransform(150,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,70);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("A0TgGIAAhkMAonAAAIAABkQqGBxqKAAQqIAAqPhxg");
	this.shape.setTransform(130,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,21.5);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#F77EBB","#F82991"],[0,1],0,17,0,-17).s().p("Ax8CqQhHAAgygyQgygyABhGQgBhFAygyQAygyBHABMAj5AAAQBHgBAyAyQAxAyAABFQAABGgxAyQgyAyhHAAg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#F77EBB","#F82991"],[0,1],0,-25,0,25).s().p("AyvD5QhTABg6g7Qg6g7AAhTIAAhiQAAhTA6g6QA6g6BTAAMAlfAAAQBTAAA6A6QA6A6ABBTIAABiQgBBTg6A7Qg6A7hTgBg");
	this.shape_1.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,280,50);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66CCFF","#6699FF","#66CCFF"],[0,0.494,1],20,15,20,-15).s().p("A0TCVIAAkqMAonAAAIAAEqg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,30);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F82991").s().p("AgKDkQgUgHgWgOQhZgygrgmQgygsgdgwQgkg5ABg4QAAhRA/glQApgZAxAAQA5AAAnAZQAcAQAVAgQAVggAdgQQAmgZA6AAQAyAAAoAZQBAAlAABRQAAA4gkA5QgdAwgyAsQgrAmhZAyQgWAOgTAHQgHACgFAAQgFAAgFgCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-23,60,46.1);
p.frameBounds = [rect];


(lib.preloader_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.instruction_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.text = new cjs.Text("text", "100px 'Arial'");
	this.text.lineHeight = 114;
	this.text.lineWidth = 317;
	this.text.setTransform(-158.4,-55.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160.4,-57.8,321,115.8);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.zakolka = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zakolka_img();
	this.instance.setTransform(41.9,-17.2,0.256,0.256,83);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.9,-17.2,89.8,34.6);
p.frameBounds = [rect];


(lib.ton4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ton4_img();
	this.instance.setTransform(-40,-103.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-103.5,80,207);
p.frameBounds = [rect];


(lib.ton3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ton3_img();
	this.instance.setTransform(-23.5,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-23.5,-21.5,47,43);
p.frameBounds = [rect];


(lib.ton2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ton2_img();
	this.instance.setTransform(-23.5,-21.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-23.5,-21.5,47,50);
p.frameBounds = [rect];


(lib.ton1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ton1_img();
	this.instance.setTransform(-37.5,-87.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-87.5,75,175);
p.frameBounds = [rect];


(lib.title_filter_body_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_en_img();
	this.instance.setTransform(-100,-20);

	this.instance_1 = new lib.title_filter_ru_img();
	this.instance_1.setTransform(-100,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-20,200,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_3_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_3_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.title_filter_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_2_en_img();

	this.instance_1 = new lib.title_filter_2_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,240,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_1_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_1_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, new cjs.Rectangle(0,0,240,40)];


(lib.title_filter_body_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_0_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_0_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.tights_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socsk_upakovka6_img();
	this.instance.setTransform(-26.5,-39.7,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26.5,-39.7,53,79.5);
p.frameBounds = [rect];


(lib.tights_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socsk_upakovka5_img();
	this.instance.setTransform(-26.5,-39.7,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26.5,-39.7,53,79.5);
p.frameBounds = [rect];


(lib.tights_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socsk_upakovka4_img();
	this.instance.setTransform(-26.5,-39.7,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26.5,-39.7,53,79.5);
p.frameBounds = [rect];


(lib.tights_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socsk_upakovka3_img();
	this.instance.setTransform(-26.5,-39.7,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26.5,-39.7,53,79.5);
p.frameBounds = [rect];


(lib.tights_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socsk_upakovka2_img();
	this.instance.setTransform(-26.5,-39.7,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26.5,-39.7,53,79.5);
p.frameBounds = [rect];


(lib.tights_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.socsk_upakovka1_img();
	this.instance.setTransform(-26.5,-39.7,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26.5,-39.7,53,79.5);
p.frameBounds = [rect];


(lib.sponge = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sponge_img();
	this.instance.setTransform(-51.5,-53.1,0.528,0.528);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.5,-53.1,103,106.2);
p.frameBounds = [rect];


(lib.shoes_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_shoes6cl_img();
	this.instance.setTransform(30,-24.2,0.464,0.464,0,8.2,-171.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqFFIAAqIIJVAAIAAKIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-32.5,60,65);
p.frameBounds = [rect];


(lib.shoes_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_shoes5cl_img();
	this.instance.setTransform(27.5,-23.8,0.471,0.472,0,7.2,-172.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqFFIAAqIIJVAAIAAKIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-32.5,60,65);
p.frameBounds = [rect];


(lib.shoes_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_shoes4cl_img();
	this.instance.setTransform(27,-28,0.487,0.487,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqFFIAAqIIJVAAIAAKIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-32.5,60,65);
p.frameBounds = [rect];


(lib.shoes_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_shoes3cl_img();
	this.instance.setTransform(27,-28,0.462,0.462,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqFFIAAqIIJVAAIAAKIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-32.5,60,65);
p.frameBounds = [rect];


(lib.shoes_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_shoes2cl_img();
	this.instance.setTransform(25,-25,0.51,0.511,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkSErIAApVIIlAAIAAJVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.5,-30,55,60);
p.frameBounds = [rect];


(lib.shoes_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_shoes1cl_img();
	this.instance.setTransform(25,-30,0.526,0.526,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqFEIAAqHIJVAAIAAKHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-32.5,60,65);
p.frameBounds = [rect];


(lib.shadows_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow6_img();
	this.instance.setTransform(-42.6,-42.9,0.568,0.568);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtHCIAAuDINbAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-45,86,90);
p.frameBounds = [rect];


(lib.shadows_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow5_img();
	this.instance.setTransform(-42.6,-42.9,0.568,0.568);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtHBIAAuCINbAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-45,86,90);
p.frameBounds = [rect];


(lib.shadows_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow4_img();
	this.instance.setTransform(-42.6,-42.9,0.568,0.568);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtHBIAAuCINbAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-45,86,90);
p.frameBounds = [rect];


(lib.shadows_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow3_img();
	this.instance.setTransform(-42.6,-42.9,0.568,0.568);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtHBIAAuCINbAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-45,86,90);
p.frameBounds = [rect];


(lib.shadows_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow2_img();
	this.instance.setTransform(-42.6,-42.9,0.568,0.568);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtHBIAAuCINbAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-45,86,90);
p.frameBounds = [rect];


(lib.shadows_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow1_img();
	this.instance.setTransform(-42.6,-42.9,0.568,0.568);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtHBIAAuCINbAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-45,86,90);
p.frameBounds = [rect];


(lib.set_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFgQiTiSAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCSQiTCUjOAAQjNAAiTiUg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.semicircular_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.semicircular_arrow_1_img();
	this.instance.setTransform(-120,-90);

	this.instance_1 = new lib.semicircular_arrow_2_img();
	this.instance_1.setTransform(-120,-90);

	this.instance_2 = new lib.semicircular_arrow_3_img();
	this.instance_2.setTransform(-120,-90);

	this.instance_3 = new lib.semicircular_arrow_4_img();
	this.instance_3.setTransform(-120,-90);

	this.instance_4 = new lib.semicircular_arrow_5_img();
	this.instance_4.setTransform(-120,-90);

	this.instance_5 = new lib.semicircular_arrow_6_img();
	this.instance_5.setTransform(-120,-90);

	this.instance_6 = new lib.semicircular_arrow_7_img();
	this.instance_6.setTransform(-120,-90);

	this.instance_7 = new lib.semicircular_arrow_8_img();
	this.instance_7.setTransform(-120,-90);

	this.instance_8 = new lib.semicircular_arrow_9_img();
	this.instance_8.setTransform(-120,-90);

	this.instance_9 = new lib.semicircular_arrow_10_img();
	this.instance_9.setTransform(-120,-90);

	this.instance_10 = new lib.semicircular_arrow_11_img();
	this.instance_10.setTransform(-120,-90);

	this.instance_11 = new lib.semicircular_arrow_12_img();
	this.instance_11.setTransform(-120,-90);

	this.instance_12 = new lib.semicircular_arrow_13_img();
	this.instance_12.setTransform(-120,-90);

	this.instance_13 = new lib.semicircular_arrow_14_img();
	this.instance_13.setTransform(-120,-90);

	this.instance_14 = new lib.semicircular_arrow_15_img();
	this.instance_14.setTransform(-120,-90);

	this.instance_15 = new lib.semicircular_arrow_16_img();
	this.instance_15.setTransform(-120,-90);

	this.instance_16 = new lib.semicircular_arrow_17_img();
	this.instance_16.setTransform(-120,-90);

	this.instance_17 = new lib.semicircular_arrow_18_img();
	this.instance_17.setTransform(-120,-90);

	this.instance_18 = new lib.semicircular_arrow_19_img();
	this.instance_18.setTransform(-120,-90);

	this.instance_19 = new lib.semicircular_arrow_20_img();
	this.instance_19.setTransform(-120,-90);

	this.instance_20 = new lib.semicircular_arrow_21_img();
	this.instance_20.setTransform(-120,-90);

	this.instance_21 = new lib.semicircular_arrow_22_img();
	this.instance_21.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[]},1).wait(3));

	// bg
	this.instance_22 = new lib.semicircular_arrow_0_img();
	this.instance_22.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(28));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-90,240,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.round_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.round_arrow_1_img();
	this.instance.setTransform(-115,-105);

	this.instance_1 = new lib.round_arrow_2_img();
	this.instance_1.setTransform(-115,-105);

	this.instance_2 = new lib.round_arrow_3_img();
	this.instance_2.setTransform(-115,-105);

	this.instance_3 = new lib.round_arrow_4_img();
	this.instance_3.setTransform(-115,-105);

	this.instance_4 = new lib.round_arrow_5_img();
	this.instance_4.setTransform(-115,-105);

	this.instance_5 = new lib.round_arrow_6_img();
	this.instance_5.setTransform(-115,-105);

	this.instance_6 = new lib.round_arrow_7_img();
	this.instance_6.setTransform(-115,-105);

	this.instance_7 = new lib.round_arrow_8_img();
	this.instance_7.setTransform(-115,-105);

	this.instance_8 = new lib.round_arrow_9_img();
	this.instance_8.setTransform(-115,-105);

	this.instance_9 = new lib.round_arrow_10_img();
	this.instance_9.setTransform(-115,-105);

	this.instance_10 = new lib.round_arrow_11_img();
	this.instance_10.setTransform(-115,-105);

	this.instance_11 = new lib.round_arrow_12_img();
	this.instance_11.setTransform(-115,-105);

	this.instance_12 = new lib.round_arrow_13_img();
	this.instance_12.setTransform(-115,-105);

	this.instance_13 = new lib.round_arrow_14_img();
	this.instance_13.setTransform(-115,-105);

	this.instance_14 = new lib.round_arrow_15_img();
	this.instance_14.setTransform(-115,-105);

	this.instance_15 = new lib.round_arrow_16_img();
	this.instance_15.setTransform(-115,-105);

	this.instance_16 = new lib.round_arrow_17_img();
	this.instance_16.setTransform(-115,-105);

	this.instance_17 = new lib.round_arrow_18_img();
	this.instance_17.setTransform(-115,-105);

	this.instance_18 = new lib.round_arrow_19_img();
	this.instance_18.setTransform(-115,-105);
	this.instance_18._off = true;

	this.instance_19 = new lib.round_arrow_20_img();
	this.instance_19.setTransform(-115,-105);

	this.instance_20 = new lib.round_arrow_21_img();
	this.instance_20.setTransform(-115,-105);

	this.instance_21 = new lib.round_arrow_22_img();
	this.instance_21.setTransform(-115,-105);

	this.instance_22 = new lib.round_arrow_23_img();
	this.instance_22.setTransform(-115,-105);

	this.instance_23 = new lib.round_arrow_24_img();
	this.instance_23.setTransform(-115,-105);

	this.instance_24 = new lib.round_arrow_25_img();
	this.instance_24.setTransform(-115,-105);

	this.instance_25 = new lib.round_arrow_26_img();
	this.instance_25.setTransform(-115,-105);

	this.instance_26 = new lib.round_arrow_27_img();
	this.instance_26.setTransform(-115,-105);

	this.instance_27 = new lib.round_arrow_28_img();
	this.instance_27.setTransform(-115,-105);

	this.instance_28 = new lib.round_arrow_29_img();
	this.instance_28.setTransform(-115,-105);

	this.instance_29 = new lib.round_arrow_30_img();
	this.instance_29.setTransform(-115,-105);

	this.instance_30 = new lib.round_arrow_31_img();
	this.instance_30.setTransform(-115,-105);

	this.instance_31 = new lib.round_arrow_32_img();
	this.instance_31.setTransform(-115,-105);

	this.instance_32 = new lib.round_arrow_33_img();
	this.instance_32.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[]},1).wait(3));
	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(19).to({_off:false},0).wait(3).to({_off:true},1).wait(17));

	// bg
	this.instance_33 = new lib.round_arrow_0_img();
	this.instance_33.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-105,230,210);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.rapunzel_hairstyle55 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rapunzel_hairstyle55_img();
	this.instance.setTransform(-54.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.5,-52.5,109,105);
p.frameBounds = [rect];


(lib.rapunzel_hairstyle44 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rapunzel_hairstyle44_img();
	this.instance.setTransform(-44.5,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.5,-58,89,116);
p.frameBounds = [rect];


(lib.rapunzel_fringle5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rapunzel_fringle5_2_img();
	this.instance.setTransform(-14.4,-133.3,0.846,0.846);

	this.instance_1 = new lib.rapunzel_fringle5_1_img();
	this.instance_1.setTransform(-154,-135,0.846,0.846);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-154,-135,308,270);
p.frameBounds = [rect];


(lib.rapunzel_fringle4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rapunzel_fringle4_img();
	this.instance.setTransform(-153.4,-135.4,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.4,-135.4,306.9,270.8);
p.frameBounds = [rect];


(lib.rapunzel_fringle3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rapunzel_fringle3_img();
	this.instance.setTransform(-153.4,-135.4,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.4,-135.4,306.9,270.8);
p.frameBounds = [rect];


(lib.prishedavka = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.prishedavka_img();
	this.instance.setTransform(-13,-155);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-13,-155,26,310);
p.frameBounds = [rect];


(lib.prish2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.prish2_img();
	this.instance.setTransform(-18,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-15,36,30);
p.frameBounds = [rect];


(lib.prish1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.prish1_img();
	this.instance.setTransform(-18,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-15,36,30);
p.frameBounds = [rect];


(lib.polotenca_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.polotenca_2_img();
	this.instance.setTransform(-150,-214.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-214.5,300,429);
p.frameBounds = [rect];


(lib.polotenca_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.polotenca_1_img();
	this.instance.setTransform(-65.6,-46.7,0.525,0.525);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.6,-46.7,131.3,93.5);
p.frameBounds = [rect];


(lib.podglaz_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.podglaz_2_img();
	this.instance.setTransform(-120,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-60,240,120);
p.frameBounds = [rect];


(lib.podglaz_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.podglaz_1_img();
	this.instance.setTransform(-159,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-159,-100,318,200);
p.frameBounds = [rect];


(lib.ployka2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.curl1_img();
	this.instance.setTransform(14.6,-138,0.482,0.253,88.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.ployka_img();
	this.instance_1.setTransform(-15.9,-180,0.796,0.796);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-17.3,-180,33.8,360);
p.frameBounds = [rect];


(lib.ployka = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ployka_img();
	this.instance.setTransform(-15.9,-180,0.796,0.796);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-15.9,-180,31.9,360);
p.frameBounds = [rect];


(lib.pipetka = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.pipetka_img();
	this.instance.setTransform(-39.7,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.7,-58,77,259);
p.frameBounds = [rect];


(lib.pincet = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pincet_img();
	this.instance.setTransform(-20.5,-114.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-114.5,41,229);
p.frameBounds = [rect];


(lib.object_24_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao0I1QjrjqAAlLQAAlKDrjqQDqjrFKAAQFLAADqDrQDrDqAAFKQAAFLjrDqQjqDrlLAAQlKAAjqjrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_23_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A7UPnIAA/NMA2pAAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-100,350,200);
p.frameBounds = [rect];


(lib.object_23_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApYJZQj4j5AAlgQAAlfD4j5QD5j5FfAAQFfAAD6D5QD4D5AAFfQAAFgj4D5Qj6D5lfAAQlfAAj5j5g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170.1);
p.frameBounds = [rect];


(lib.object_22_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoRISQjcjcABk2QgBk1DcjcQDcjbE1AAQE3AADbDbQDbDcAAE1QAAE2jbDcQjbDbk3AAQk1AAjcjbg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_21_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmnGnQiwivAAj4QAAj3CwiwQCwiwD3AAQD4AACwCwQCwCwAAD3QAAD4iwCvQiwCxj4AAQj3AAiwixg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.object_20_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A7mbnQrdrcAAwLQAAwLLdrbQLcrdQKAAQQLAALcLdQLdLbAAQLQAAQLrdLcQrcLcwLABQwKgBrcrcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.object_19_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Az3T4QoPoPgBrpQABroIPoPQIPoQLoAAQLpAAIPIQQIPIPABLoQgBLpoPIPQoPIPrpABQrogBoPoPg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,360,360);
p.frameBounds = [rect];


(lib.object_18_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A5hhaIDKqxMAv5AO5IjGJeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-163.4,-78,326.8,156.1);
p.frameBounds = [rect];


(lib.object_18_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIMJQlClBAAnIQAAnGFClCQFClCHGAAQHHAAFCFCQFCFCAAHGQAAHIlCFBQlCFCnHAAQnGAAlClCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,220,220);
p.frameBounds = [rect];


(lib.object_17_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQkkklAAmeQAAmdEkklQElkkGdAAQGeAAElEkQEkElAAGdQAAGekkElQklEkmeAAQmdAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_17_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A2FWFQpKpJABs8QgBs7JKpKQJKpJM7AAQM8AAJJJJQJKJKAAM7QAAM8pKJJQpJJLs8gBQs7ABpKpLg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.object_16_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnKHLQi+i+AAkNQAAkMC+i+QC+i+EMAAQEMAAC/C+QC/C+gBEMQABENi/C+Qi/C/kMgBQkMABi+i/g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect];


(lib.object_16_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnuHvQjMjOgBkhQABkgDMjOQDOjNEgAAQEiAADNDNQDMDOABEgQgBEhjMDOQjNDMkiABQkggBjOjMg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_15_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxqJ8QnVkHAAl1QAAlzHVkIQHVkHKVgBQKWABHVEHQHUEIABFzQgBF1nUEHQnVEIqWAAQqVAAnVkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-90,320,180);
p.frameBounds = [rect];


(lib.object_14_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQkkklAAmeQAAmdEkklQElklGdABQGegBElElQElElgBGdQABGeklElQklEkmeAAQmdAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_14_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao1I1QjpjqgBlLQABlKDpjrQDrjpFKgBQFLABDqDpQDrDrAAFKQAAFLjrDqQjqDrlLAAQlKAAjrjrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_13_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao0I2QjrjrAAlLQAAlKDrjqQDqjrFKAAQFLAADrDrQDpDqABFKQgBFLjpDrQjrDplLABQlKgBjqjpg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_12_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQkkklAAmeQAAmdEkklQElkkGdAAQGeAAElEkQEkElAAGdQAAGekkElQklEkmeAAQmdAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_11_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EghIAhJQtutvAAzaQAAzZNutvQNvtuTZAAQTaAANvNuQNuNvAATZQAATatuNvQtvNuzaAAQzZAAtvtug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.object_10_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao0I1QjrjrAAlKQAAlKDrjrQDqjpFKgBQFLABDqDpQDrDrAAFKQAAFKjrDrQjqDqlLABQlKgBjqjqg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_10_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoRISQjcjcABk2QgBk2DcjcQDcjaE1AAQE2AADcDaQDcDcgBE2QABE2jcDcQjcDbk2AAQk1AAjcjbg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A90d0QsWsWAAxeQAAxdMWsXQMXsWRdgBQReABMWMWQMXMXAARdQAAResXMWQsWMXxeABQxdgBsXsXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-270,540,540);
p.frameBounds = [rect];


(lib.object_9_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ak9E9QiEiDAAi6QAAi5CEiEQCEiEC5AAQC6AACDCEQCECEABC5QgBC6iECDQiDCEi6ABQi5gBiEiEg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.object_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqfKfQkVkWgBmJQABmHEVkYQEXkVGIgBQGJABEWEVQEXEYAAGHQAAGJkXEWQkWEXmJAAQmIAAkXkXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoRISQjcjcABk2QgBk1DcjcQDcjcE1ABQE2gBDcDcQDbDcAAE1QAAE2jbDcQjcDbk2AAQk1AAjcjbg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A8tcuQr5r6gBw0QABwzL5r6QL6r5QzAAQQ0AAL5L5QL7L6AAQzQAAQ0r7L6Qr5L5w0AAQwzAAr6r5g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-260,-259.9,520,520);
p.frameBounds = [rect];


(lib.object_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmnGnQiwivAAj4QAAj3CwiwQCwiwD3AAQD4AACvCwQCxCwAAD3QAAD4ixCvQivCxj4AAQj3AAiwixg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.object_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao1I2QjpjrgBlLQABlKDpjqQDrjrFKAAQFLAADqDrQDrDqAAFKQAAFLjrDrQjqDplLABQlKgBjrjpg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkIAAl0QAAl0EIkHQEHkIF0AAQF0AAEIEIQEHEHABF0QgBF0kHEIQkIEHl0ABQl0gBkHkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A7mbnQrdrcAAwLQAAwLLdrcQLcrbQKgBQQLABLcLbQLcLcABQLQgBQLrcLcQrcLcwLABQwKgBrcrcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.object_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqeKgQkXkXAAmJQAAmIEXkXQEWkVGIgBQGJABEXEVQEVEXABGIQgBGJkVEXQkXEVmJABQmIgBkWkVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQkkklAAmeQAAmdEkklQElklGdABQGegBElElQEkElAAGdQAAGekkElQklEkmeAAQmdAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A7mbnQrdrcAAwLQAAwKLdrcQLcrdQKAAQQLAALcLdQLcLcABQKQgBQLrcLcQrcLcwLABQwKgBrcrcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.object_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AzpCuIEjueIUCFfIOuP5IitCJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.8,-75.3,251.7,150.6);
p.frameBounds = [rect];


(lib.object_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao1I1QjpjqgBlLQABlKDpjrQDrjpFKgBQFLABDqDpQDrDrAAFKQAAFLjrDqQjqDrlLAAQlKAAjrjrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.milo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.milo_img();
	this.instance.setTransform(-100,-77.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-77.5,200,155);
p.frameBounds = [rect];


(lib.lower_shadow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.lower_shadow_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.lokon_straight3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lokon_straight3_img();
	this.instance.setTransform(-35.2,-239.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35.2,-239.3,73,479);
p.frameBounds = [rect];


(lib.lokon_straight2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lokon_straight2_img();
	this.instance.setTransform(-35.2,-239.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35.2,-239.3,73,479);
p.frameBounds = [rect];


(lib.lokon_straight1_rap = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lokon_straight1_rap_img();
	this.instance.setTransform(-35.2,-239.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35.2,-239.3,73,479);
p.frameBounds = [rect];


(lib.lokon_curl_rap = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lokon_curl_rap_img();
	this.instance.setTransform(-43.5,-235);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43.5,-235,87,470);
p.frameBounds = [rect];


(lib.location_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_2_4_img();
	this.instance.setTransform(-230,-125);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-125,460,250);
p.frameBounds = [rect];


(lib.location_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_2_3_img();
	this.instance.setTransform(-140,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-105,280,210);
p.frameBounds = [rect];


(lib.location_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_2_2_img();
	this.instance.setTransform(-170,-145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-145,340,290);
p.frameBounds = [rect];


(lib.location_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_2_1_img();
	this.instance.setTransform(-150,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-120,300,240);
p.frameBounds = [rect];


(lib.location_0_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_4_img();
	this.instance.setTransform(-211,-107);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-211,-107,422,214);
p.frameBounds = [rect];


(lib.location_0_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_3_img();
	this.instance.setTransform(-117,-82.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-117,-82.5,234,165);
p.frameBounds = [rect];


(lib.location_0_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_2_img();
	this.instance.setTransform(-152,-123.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152,-123.5,304,247);
p.frameBounds = [rect];


(lib.location_0_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_1_img();
	this.instance.setTransform(-133,-102);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-133,-102,266,204);
p.frameBounds = [rect];


(lib.lips_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstic6_img();
	this.instance.setTransform(-28.5,-67.8,0.679,0.679);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqK7IAA11IJVAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-70,60,140);
p.frameBounds = [rect];


(lib.lips_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstic5_img();
	this.instance.setTransform(-28.5,-67.8,0.679,0.679);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqK7IAA11IJVAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-70,60,140);
p.frameBounds = [rect];


(lib.lips_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstic4_img();
	this.instance.setTransform(-28.5,-67.8,0.679,0.679);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqK7IAA11IJVAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-70,60,140);
p.frameBounds = [rect];


(lib.lips_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstic3_img();
	this.instance.setTransform(-28.5,-67.8,0.679,0.679);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqK7IAA11IJVAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-70,60,140);
p.frameBounds = [rect];


(lib.lips_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstic2_img();
	this.instance.setTransform(-28.5,-67.8,0.679,0.679);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqK7IAA11IJVAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-70,60,140);
p.frameBounds = [rect];


(lib.lips_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstic1_img();
	this.instance.setTransform(-28.5,-67.8,0.679,0.679);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqK7IAA11IJVAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-70,60,140);
p.frameBounds = [rect];


(lib.kapla = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.kapla_img();
	this.instance.setTransform(-25,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-48.5,50,97);
p.frameBounds = [rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,220,30);
p.frameBounds = [rect];


(lib.indicator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.indicator_1_img();
	this.instance.setTransform(-140,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-40,280,80);
p.frameBounds = [rect];


(lib.hint_filter_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_filter_arrow_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.hint_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_2_img();
	this.instance.setTransform(-33,-51.1,0.825,0.825);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-51.1,66,102.3);
p.frameBounds = [rect];


(lib.hint_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_1_img();
	this.instance.setTransform(-110,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-80,220,160);
p.frameBounds = [rect];


(lib.hero_top_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_top1_img();
	this.instance.setTransform(-83.2,-68.2,0.73,0.73);

	this.instance_1 = new lib.hero_top2_img();
	this.instance_1.setTransform(-180.2,-76.2,0.73,0.73);

	this.instance_2 = new lib.hero_top3_img();
	this.instance_2.setTransform(-172.2,-70.2,0.73,0.73);

	this.instance_3 = new lib.hero_top4_img();
	this.instance_3.setTransform(-181.7,-76.2,0.73,0.73);

	this.instance_4 = new lib.hero_top5_img();
	this.instance_4.setTransform(-166.7,-67.2,0.73,0.73);

	this.instance_5 = new lib.hero_top6_img();
	this.instance_5.setTransform(-80.7,-66.2,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.2,-68.2,166.5,136.5);
p.frameBounds = [rect, new cjs.Rectangle(-180.2,-76.2,297.1,208.1), new cjs.Rectangle(-172.2,-70.2,289.8,194.9), new cjs.Rectangle(-181.7,-76.2,297.1,208.1), new cjs.Rectangle(-166.7,-67.2,289.8,186.2), new cjs.Rectangle(-80.7,-66.2,158.4,132.2)];


(lib.hero_socks_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_socks1_img();
	this.instance.setTransform(-64.4,-215.2,0.73,0.73);

	this.instance_1 = new lib.hero_socks2_img();
	this.instance_1.setTransform(-64.4,-215.2,0.73,0.73);

	this.instance_2 = new lib.hero_socks3_img();
	this.instance_2.setTransform(-64.9,0.5,0.73,0.73);

	this.instance_3 = new lib.hero_socks4_img();
	this.instance_3.setTransform(-64.9,1.3,0.73,0.73);

	this.instance_4 = new lib.hero_socks5_img();
	this.instance_4.setTransform(-64.4,83.3,0.73,0.73);

	this.instance_5 = new lib.hero_socks6_img();
	this.instance_5.setTransform(-64.4,35.8,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.4,-215.2,130,431.5);
p.frameBounds = [rect, rect, new cjs.Rectangle(-64.9,0.5,112.4,213.2), new cjs.Rectangle(-64.9,1.3,112.4,213.2), new cjs.Rectangle(-64.4,83.3,93.5,131.4), new cjs.Rectangle(-64.4,35.8,108.1,178.9), null];


(lib.hero_sin = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_sin_img();
	this.instance.setTransform(-152.8,-205.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.8,-205.2,305.6,410.5);
p.frameBounds = [rect];


(lib.hero_shoes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_shoes1_img();
	this.instance.setTransform(-50,-56.5,0.73,0.73);

	this.instance_1 = new lib.hero_shoes2_img();
	this.instance_1.setTransform(-50,-46,0.73,0.73);

	this.instance_2 = new lib.hero_shoes3_img();
	this.instance_2.setTransform(-53.5,-64.5,0.73,0.73);

	this.instance_3 = new lib.hero_shoes4_img();
	this.instance_3.setTransform(-54,-58.5,0.73,0.73);

	this.instance_4 = new lib.hero_shoes5_img();
	this.instance_4.setTransform(-50,-56.5,0.73,0.73);

	this.instance_5 = new lib.hero_shoes6_img();
	this.instance_5.setTransform(-54,-65,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-56.5,100,113.2);
p.frameBounds = [rect, new cjs.Rectangle(-50,-46,97.8,100.8), new cjs.Rectangle(-53.5,-64.5,103.7,117.6), new cjs.Rectangle(-54,-58.5,102.2,113.2), new cjs.Rectangle(-50,-56.5,100,112.4), new cjs.Rectangle(-54,-65,103.7,117.6), null];


(lib.hero_shadow_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_shadow0_img();
	this.instance.setTransform(-44,-59.1,0.293,0.293);

	this.instance_1 = new lib.hero_shadow1_img();
	this.instance_1.setTransform(-44,-59.1,0.293,0.293);

	this.instance_2 = new lib.hero_shadow2_img();
	this.instance_2.setTransform(-44,-59.1,0.293,0.293);

	this.instance_3 = new lib.hero_shadow3_img();
	this.instance_3.setTransform(-44,-59.1,0.293,0.293);

	this.instance_4 = new lib.hero_shadow4_img();
	this.instance_4.setTransform(-44,-59.1,0.293,0.293);

	this.instance_5 = new lib.hero_shadow5_img();
	this.instance_5.setTransform(-44,-59.1,0.293,0.293);

	this.instance_6 = new lib.hero_shadow6_img();
	this.instance_6.setTransform(-44,-59.1,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44,-59.1,88,118.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.hero_rouge_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hero_rouge1_img();
	this.instance.setTransform(-44,-59.1,0.293,0.293);

	this.instance_1 = new lib.hero_rouge2_img();
	this.instance_1.setTransform(-44,-59.1,0.293,0.293);

	this.instance_2 = new lib.hero_rouge3_img();
	this.instance_2.setTransform(-44,-59.1,0.293,0.293);

	this.instance_3 = new lib.hero_rouge4_img();
	this.instance_3.setTransform(-44,-59.1,0.293,0.293);

	this.instance_4 = new lib.hero_rouge5_img();
	this.instance_4.setTransform(-44,-59.1,0.293,0.293);

	this.instance_5 = new lib.hero_rouge6_img();
	this.instance_5.setTransform(-44,-59.1,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44,-59.1,88,118.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.hero_neclare_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_neclare1_img();
	this.instance.setTransform(-17.5,-8,0.73,0.73);

	this.instance_1 = new lib.hero_neclare2_img();
	this.instance_1.setTransform(-19.4,-9.2,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-17.5,-8,35.1,16.1);
p.frameBounds = [rect, new cjs.Rectangle(-19.4,-9.2,38,17.5), null];


(lib.hero_main_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.instance = new lib.hero_eyelashes4_img();
	this.instance.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.eyes_img();
	this.instance_1.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.hero_eyebrows3_img();
	this.instance_2.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.hero_shadow2_img();
	this.instance_3.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// graph
	this.instance_4 = new lib.hero_lips2_img();
	this.instance_4.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// graph
	this.instance_5 = new lib.hero_rouge3_img();
	this.instance_5.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// graph
	this.instance_6 = new lib.hairstyle_front_img();
	this.instance_6.setTransform(4,-369.7,0.243,0.243);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// graph
	this.instance_7 = new lib.head1_img();
	this.instance_7.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// graph
	this.instance_8 = new lib.hero_bottom3_img();
	this.instance_8.setTransform(-57.7,-228.7,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// graph
	this.instance_9 = new lib.hero_top3_img();
	this.instance_9.setTransform(-109.6,-235.8,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// graph
	this.instance_10 = new lib.hero_shoes1_img();
	this.instance_10.setTransform(-10.3,261.5,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// graph
	this.instance_11 = new lib.hero_socks4_img();
	this.instance_11.setTransform(-6.4,148.2,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// graph
	this.instance_12 = new lib.body4_1_img();
	this.instance_12.setTransform(-175,-270.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// graph
	this.instance_13 = new lib.curly_locon3_img();
	this.instance_13.setTransform(44.1,-326.6,0.515,0.515,0,8.5,-171.5);

	this.instance_14 = new lib.curly_locon3_img();
	this.instance_14.setTransform(61.3,-326.1,0.515,0.515,0,4,-176);

	this.instance_15 = new lib.curly_locon3_img();
	this.instance_15.setTransform(74.2,-323.9,0.515,0.515,-10.4);

	this.instance_16 = new lib.curly_locon3_img();
	this.instance_16.setTransform(62.5,-326.4,0.515,0.515,-3.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-369.7,355.2,744.3);
p.frameBounds = [rect];


(lib.hero_lips0_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_lips0_2_img();
	this.instance.setTransform(-152.8,-205.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.8,-205.2,305.6,410.5);
p.frameBounds = [rect];


(lib.hero_lips0_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_lips0_1_img();
	this.instance.setTransform(-152.8,-205.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.8,-205.2,305.6,410.5);
p.frameBounds = [rect];


(lib.hero_lips0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_lips0_img();
	this.instance.setTransform(-152.8,-205.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.8,-205.2,305.6,410.5);
p.frameBounds = [rect];


(lib.hero_lips_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_lips0_img();
	this.instance.setTransform(-44,-59.1,0.293,0.293);

	this.instance_1 = new lib.hero_lips1_img();
	this.instance_1.setTransform(-44,-59.1,0.293,0.293);

	this.instance_2 = new lib.hero_lips2_img();
	this.instance_2.setTransform(-44,-59.1,0.293,0.293);

	this.instance_3 = new lib.hero_lips3_img();
	this.instance_3.setTransform(-44,-59.1,0.293,0.293);

	this.instance_4 = new lib.hero_lips4_img();
	this.instance_4.setTransform(-44,-59.1,0.293,0.293);

	this.instance_5 = new lib.hero_lips5_img();
	this.instance_5.setTransform(-44,-59.1,0.293,0.293);

	this.instance_6 = new lib.hero_lips6_img();
	this.instance_6.setTransform(-44,-59.1,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44,-59.1,88,118.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.hero_hat_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_hat1_img();
	this.instance.setTransform(-57.3,-54.7,0.73,0.73);

	this.instance_1 = new lib.hero_hat2_img();
	this.instance_1.setTransform(-55.1,-51.4,0.72,0.72);

	this.instance_2 = new lib.hero_hat3_img();
	this.instance_2.setTransform(-45.1,-58.9,0.72,0.72);

	this.instance_3 = new lib.hero_hat4_img();
	this.instance_3.setTransform(-42.1,-50,0.72,0.72);

	this.instance_4 = new lib.hero_hat5_img();
	this.instance_4.setTransform(-46.1,-49.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.3,-54.7,114.6,109.5);
p.frameBounds = [rect, new cjs.Rectangle(-55.1,-51.4,112.3,123.9), new cjs.Rectangle(-45.1,-58.9,94.3,113.8), new cjs.Rectangle(-42.1,-50,84.3,100.1), new cjs.Rectangle(-46.1,-49.8,94.3,106.6), null];


(lib.hero_glasses_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_glasses1_img();
	this.instance.setTransform(-36.5,-12.8,0.73,0.73);

	this.instance_1 = new lib.hero_glasses2_img();
	this.instance_1.setTransform(-35.7,-12.5,0.73,0.73);

	this.instance_2 = new lib.hero_glasses3_img();
	this.instance_2.setTransform(-37.4,-11.2,0.73,0.73);

	this.instance_3 = new lib.hero_glasses4_img();
	this.instance_3.setTransform(-31.6,-14.8,0.73,0.73);

	this.instance_4 = new lib.hero_glasses5_img();
	this.instance_4.setTransform(-33.8,-13.2,0.73,0.73);

	this.instance_5 = new lib.hero_glasses6_img();
	this.instance_5.setTransform(-37.4,-13.5,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-36.5,-12.8,73,25.6);
p.frameBounds = [rect, new cjs.Rectangle(-35.7,-12.5,71.6,27), new cjs.Rectangle(-37.4,-11.2,75.9,23.4), new cjs.Rectangle(-31.6,-14.8,64.3,27.8), new cjs.Rectangle(-33.8,-13.2,68.6,28.5), new cjs.Rectangle(-37.4,-13.5,75.9,27), null];


(lib.hero_eyelashes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_eyelashes1_img();
	this.instance.setTransform(-44,-59.1,0.293,0.293);

	this.instance_1 = new lib.hero_eyelashes2_img();
	this.instance_1.setTransform(-44,-59.1,0.293,0.293);

	this.instance_2 = new lib.hero_eyelashes3_img();
	this.instance_2.setTransform(-44,-59.1,0.293,0.293);

	this.instance_3 = new lib.hero_eyelashes4_img();
	this.instance_3.setTransform(-44,-59.1,0.293,0.293);

	this.instance_4 = new lib.hero_eyelashes5_img();
	this.instance_4.setTransform(-44,-59.1,0.293,0.293);

	this.instance_5 = new lib.hero_eyelashes6_img();
	this.instance_5.setTransform(-44,-59.1,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44,-59.1,88,118.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.hero_eyebrows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_eyebrows1_img();
	this.instance.setTransform(-44,-59.1,0.293,0.293);

	this.instance_1 = new lib.hero_eyebrows2_img();
	this.instance_1.setTransform(-44,-59.1,0.293,0.293);

	this.instance_2 = new lib.hero_eyebrows3_img();
	this.instance_2.setTransform(-44,-59.1,0.293,0.293);

	this.instance_3 = new lib.hero_eyebrows4_img();
	this.instance_3.setTransform(-44,-59.1,0.293,0.293);

	this.instance_4 = new lib.hero_eyebrows5_img();
	this.instance_4.setTransform(-44,-59.1,0.293,0.293);

	this.instance_5 = new lib.hero_eyebrows6_img();
	this.instance_5.setTransform(-44,-59.1,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44,-59.1,88,118.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.hero_bottom_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bottom1_img();
	this.instance.setTransform(-91.9,-77.7,0.73,0.73);

	this.instance_1 = new lib.hero_bottom2_img();
	this.instance_1.setTransform(-78.4,-54.2,0.73,0.73);

	this.instance_2 = new lib.hero_bottom3_img();
	this.instance_2.setTransform(-122.4,-200.7,0.73,0.73);

	this.instance_3 = new lib.hero_bottom4_img();
	this.instance_3.setTransform(-75.9,-53.2,0.73,0.73);

	this.instance_4 = new lib.hero_bottom5_img();
	this.instance_4.setTransform(-70.9,-56.2,0.73,0.73);

	this.instance_5 = new lib.hero_bottom6_img();
	this.instance_5.setTransform(-86.9,-51.2,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91.9,-77.7,184,155.5);
p.frameBounds = [rect, new cjs.Rectangle(-78.4,-54.2,144.6,155.5), new cjs.Rectangle(-122.4,-200.7,237.3,311), new cjs.Rectangle(-75.9,-53.2,139.5,105.9), new cjs.Rectangle(-70.9,-56.2,132.9,110.3), new cjs.Rectangle(-86.9,-51.2,166.5,147.5)];


(lib.hero_bag_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bag1_img();
	this.instance.setTransform(-68.9,-100,0.73,0.73);

	this.instance_1 = new lib.hero_bag2_img();
	this.instance_1.setTransform(-62.4,-94.5,0.73,0.73);

	this.instance_2 = new lib.hero_bag3_img();
	this.instance_2.setTransform(-70.4,-94.5,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.9,-100,138,200);
p.frameBounds = [rect, new cjs.Rectangle(-62.4,-94.5,126.3,258.4), new cjs.Rectangle(-70.4,-94.5,140.9,197.1), null];


(lib.hero_accessory_hand_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_accessory_hand_1_img();
	this.instance.setTransform(-73.4,-153.3,0.73,0.73);

	this.instance_1 = new lib.hero_accessory_hand_2_img();
	this.instance_1.setTransform(-66.4,-133.3,0.73,0.73);

	this.instance_2 = new lib.hero_accessory_hand_3_img();
	this.instance_2.setTransform(-65.4,-142.3,0.73,0.73);

	this.instance_3 = new lib.hero_accessory_hand_4_img();
	this.instance_3.setTransform(-63.4,-193.3,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.4,-153.3,146.8,306.6);
p.frameBounds = [rect, new cjs.Rectangle(-66.4,-133.3,125.6,280.3), new cjs.Rectangle(-65.4,-142.3,127.8,217.6), new cjs.Rectangle(-63.4,-193.3,120.5,273.8), null];


(lib.headdress_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_hat5_img();
	this.instance.setTransform(-24.7,-27.9,0.377,0.377);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkDEsIAApXIIHAAIAAJXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26,-30,52,60);
p.frameBounds = [rect];


(lib.headdress_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_hat4_img();
	this.instance.setTransform(-24.8,-29.4,0.424,0.424);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aj5ErIAApVIHzAAIAAJVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-30,50,60);
p.frameBounds = [rect];


(lib.headdress_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_hat3_img();
	this.instance.setTransform(-24.7,-29.8,0.377,0.377);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aj5FEIAAqHIHzAAIAAKHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-32.5,50,65);
p.frameBounds = [rect];


(lib.headdress_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_hat2_img();
	this.instance.setTransform(-29.4,-32.4,0.377,0.377);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqFEIAAqHIJVAAIAAKHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-32.4,60,65);
p.frameBounds = [rect];


(lib.headdress_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_hat1_img();
	this.instance.setTransform(-29.6,-28.2,0.377,0.377);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqEsIAApXIJVAAIAAJXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect];


(lib.head0_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.head0_1_img();
	this.instance.setTransform(-152.8,-205.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.8,-205.2,305.6,410.5);
p.frameBounds = [rect];


(lib.hanger = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hanger_img();
	this.instance.setTransform(-50,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-30,100,60);
p.frameBounds = [rect];


(lib.gubka = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gubka_img();
	this.instance.setTransform(-75,-75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.glasses_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_glasses6_img();
	this.instance.setTransform(-35,-12,0.673,0.673);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AldCWIAAkqIK7AAIAAEqg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-15,70,30);
p.frameBounds = [rect];


(lib.glasses_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_glasses5_img();
	this.instance.setTransform(-33,-14,0.691,0.692);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlDCWIAAkrIKHAAIAAErg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-15,65.5,30);
p.frameBounds = [rect];


(lib.glasses_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_glasses4_img();
	this.instance.setTransform(-30,-13,0.682,0.683);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqCLIAAkWIJVAAIAAEWg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-14,60,28);
p.frameBounds = [rect];


(lib.glasses_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_glasses3_img();
	this.instance.setTransform(-35,-11,0.673,0.673);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AldB3IAAjtIK7AAIAADtg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-12,70,24);
p.frameBounds = [rect];


(lib.glasses_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_glasses2_img();
	this.instance.setTransform(-35,-13,0.714,0.715);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AldCMIAAkWIK7AAIAAEWg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-14,70,28);
p.frameBounds = [rect];


(lib.glasses_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_glasses1_img();
	this.instance.setTransform(-35,-12,0.7,0.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AldB9IAAj5IK7AAIAAD5g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-12.5,70,25);
p.frameBounds = [rect];


(lib.filters_body_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_open_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_body_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_exit_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_bg_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_bg_img();
	this.instance.setTransform(-190,-130);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-130,380,260);
p.frameBounds = [rect];


(lib.eyelashes_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara6_img();
	this.instance.setTransform(-22.5,-75,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqMfIAA49IJVAAIAAY9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-80,60,160);
p.frameBounds = [rect];


(lib.eyelashes_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara5_img();
	this.instance.setTransform(-22.5,-75,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqMfIAA49IJVAAIAAY9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-80,60,160);
p.frameBounds = [rect];


(lib.eyelashes_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara4_img();
	this.instance.setTransform(-22.5,-75,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqMfIAA49IJVAAIAAY9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-80,60,160);
p.frameBounds = [rect];


(lib.eyelashes_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara3_img();
	this.instance.setTransform(-22.5,-75,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqMfIAA49IJVAAIAAY9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-80,60,160);
p.frameBounds = [rect];


(lib.eyelashes_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara2_img();
	this.instance.setTransform(-22.5,-75,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqMfIAA49IJVAAIAAY9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-80,60,160);
p.frameBounds = [rect];


(lib.eyelashes_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mascara1_img();
	this.instance.setTransform(-22.5,-75,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqMfIAA49IJVAAIAAY9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-80,60,160);
p.frameBounds = [rect];


(lib.eyebrows_v = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.eyebrows_v_img();
	this.instance.setTransform(-5,-3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-5,-3,10,6);
p.frameBounds = [rect];


(lib.eyebrows_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil_new7_img();
	this.instance.setTransform(64.4,-77.1,1,1,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuKKMIYW4WID/D/I4WYWg");
	this.shape.setTransform(0.8,-1.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.9,-92,181.6,181.5);
p.frameBounds = [rect];


(lib.eyebrows_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil_new1_img();
	this.instance.setTransform(64.4,-77.1,1,1,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuKKMIYW4WID/D/I4WYWg");
	this.shape.setTransform(0.8,-1.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.9,-92,181.6,181.5);
p.frameBounds = [rect];


(lib.eyebrows_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil_new5_img();
	this.instance.setTransform(64.4,-77.1,1,1,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuKKMIYW4WID/D/I4WYWg");
	this.shape.setTransform(0.8,-1.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.9,-92,181.6,181.5);
p.frameBounds = [rect];


(lib.eyebrows_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil_new4_img();
	this.instance.setTransform(64.3,-77.1,1,1,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuKKMIYW4WID/D/I4WYWg");
	this.shape.setTransform(0.8,-1.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.9,-92,181.6,181.5);
p.frameBounds = [rect];


(lib.eyebrows_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil_new6_img();
	this.instance.setTransform(64.3,-77.1,1,1,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuKKMIYW4WID/D/I4WYWg");
	this.shape.setTransform(0.8,-1.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.9,-92,181.6,181.5);
p.frameBounds = [rect];


(lib.eyebrows_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil_new3_img();
	this.instance.setTransform(64.3,-77.1,1,1,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuKKMIYW4WID/D/I4WYWg");
	this.shape.setTransform(0.8,-1.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.9,-92,181.6,181.5);
p.frameBounds = [rect];


(lib.decor_locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.instance = new lib.back_f2_img();
	this.instance.setTransform(985.7,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.back_f1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1202.7,600);
p.frameBounds = [rect];


(lib.curly_locon4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.curly_locon4_img();
	this.instance.setTransform(53.2,-148.4,0.703,0.703,0,3.2,-176.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.1,-153.5,106.3,307);
p.frameBounds = [rect];


(lib.curly_locon3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.curly_locon3_img();
	this.instance.setTransform(-35.2,-239.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35.2,-239.3,73,341);
p.frameBounds = [rect];


(lib.color2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.color2_1_img();
	this.instance.setTransform(-50,-123);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-123,100,246);
p.frameBounds = [rect];


(lib.color2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.color2_img();
	this.instance.setTransform(-50,-123);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-123,100,246);
p.frameBounds = [rect];


(lib.color1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.color1_1_img();
	this.instance.setTransform(-50,-123);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-123,100,246);
p.frameBounds = [rect];


(lib.color1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.color1_img();
	this.instance.setTransform(-50,-123);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-123,100,246);
p.frameBounds = [rect];


(lib.checkpoint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AmOPnIAA/NIMdAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-100,80,200);
p.frameBounds = [rect];


(lib.bubblescopy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bubbles1_img();
	this.instance.setTransform(-38.1,-18.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38.1,-18.1,68.4,44.7);
p.frameBounds = [rect];


(lib.brush4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.brush4_img();
	this.instance.setTransform(-50,-95.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-95.5,100,191);
p.frameBounds = [rect];


(lib.brush3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.brush3_img();
	this.instance.setTransform(-50,-95.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-95.5,100,191);
p.frameBounds = [rect];


(lib.brush2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.brush2_img();
	this.instance.setTransform(-50,-95.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-95.5,100,191);
p.frameBounds = [rect];


(lib.brush = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.brush_img();
	this.instance.setTransform(-25,-187);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-187,50,374);
p.frameBounds = [rect];


(lib.briz1_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.briz1_2_img();
	this.instance.setTransform(-100,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.briz1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.briz1_1_img();
	this.instance.setTransform(-100,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.body_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{en:0,ru:1,de:2,fr:3,es:4,pt:5,tr:6});

	// graph
	this.instance = new lib.title_en_img();
	this.instance.setTransform(-295,-295);

	this.instance_1 = new lib.title_ru_img();
	this.instance_1.setTransform(-295,-295);

	this.instance_2 = new lib.title_de_img();
	this.instance_2.setTransform(-295,-295);

	this.instance_3 = new lib.title_fr_img();
	this.instance_3.setTransform(-295,-295);

	this.instance_4 = new lib.title_es_img();
	this.instance_4.setTransform(-295,-295);

	this.instance_5 = new lib.title_pt_img();
	this.instance_5.setTransform(-295,-295);

	this.instance_6 = new lib.title_tr_img();
	this.instance_6.setTransform(-295,-295);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-295,-295,590,590);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pointer_img();
	this.instance.setTransform(-112,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-90,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-60,180,120);
p.frameBounds = [rect];


(lib.body_nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.blush_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge6_img();
	this.instance.setTransform(-39.7,-28.6,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGQIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.blush_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge5_img();
	this.instance.setTransform(-39.7,-28.6,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGQIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.blush_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge4_img();
	this.instance.setTransform(-39.7,-28.6,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGQIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.blush_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge3_img();
	this.instance.setTransform(-39.8,-28.6,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGQIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.blush_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge2_img();
	this.instance.setTransform(-39.8,-28.6,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGQIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.blush_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge1_img();
	this.instance.setTransform(-39.8,-28.6,0.53,0.53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGQIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.blesk2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blesk2_img();
	this.instance.setTransform(-25,-91.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-91.5,50,183);
p.frameBounds = [rect];


(lib.blesk1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blesk1_img();
	this.instance.setTransform(-26.5,-72.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-26.5,-72.5,53,145);
p.frameBounds = [rect];


(lib.bg_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_title_img();
	this.instance.setTransform(-295,-295);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-295,-295,590,590);
p.frameBounds = [rect];


(lib.beads_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_neclare2_img();
	this.instance.setTransform(-19,-8.7,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aj5B9IAAj5IHzAAIAAD5g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-12.5,50,25);
p.frameBounds = [rect];


(lib.beads_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_neclare1_img();
	this.instance.setTransform(-24,-10.9,1,1,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqCVIAAkpIJVAAIAAEpg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-15,60,30);
p.frameBounds = [rect];


(lib.balsam3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.balsam3_1_img();
	this.instance.setTransform(-37.5,-34.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-34.5,75,69);
p.frameBounds = [rect];


(lib.balsam3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.balsam3_img();
	this.instance.setTransform(-40,-103);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-103,80,206);
p.frameBounds = [rect];


(lib.balsam2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.balsam2_img();
	this.instance.setTransform(-25,-71);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-71,50,142);
p.frameBounds = [rect];


(lib.balsam1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.balsam1_1_img();
	this.instance.setTransform(-100,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.balsam1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.balsam1_img();
	this.instance.setTransform(-22.8,-78.3,0.569,0.569);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-22.8,-78.3,45.6,156.6);
p.frameBounds = [rect];


(lib.bag_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bag3_img();
	this.instance.setTransform(-56.9,-46.8,0.444,0.444,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkrKpIgokSIIkxIIBDAAIBAESIjzRRg");
	this.shape.setTransform(-0.5,-1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.9,-70,113.9,139.1);
p.frameBounds = [rect];


(lib.bag_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bag2_img();
	this.instance.setTransform(-39,-80,0.452,0.452);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmzLmIB5ppIKzu3IA7AHIpsZug");
	this.shape.setTransform(1.4,0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.2,-81.8,87.3,165.4);
p.frameBounds = [rect];


(lib.bag_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bag1_img();
	this.instance.setTransform(-92.2,-30.7,0.584,0.584,-37);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkBKSIBL4cIBvAAIFJYvIgTCXIl6BPg");
	this.shape.setTransform(9,-0.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-92.2,-97.1,184.4,194.2);
p.frameBounds = [rect];


(lib.animation_for_pointer_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.animation_for_pointer_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.accessory_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_accessory_hand_4_img();
	this.instance.setTransform(-18,-40,0.213,0.213);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjRi5IAMiAIDBh6IA3ABICfD+Ii0JkIg/AEg");
	this.shape.setTransform(1.1,0.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.9,-43.2,42.1,87.4);
p.frameBounds = [rect];


(lib.accessory_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_accessory_hand_3_img();
	this.instance.setTransform(-26,-45,0.302,0.302);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkdjEICDjUIEKhNICpBvIAFE0IjpInIhXABg");
	this.shape.setTransform(-1.1,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29.8,-48.9,57.3,97.3);
p.frameBounds = [rect];


(lib.accessory_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_accessory_hand_2_img();
	this.instance.setTransform(-18,-40,0.208,0.208);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AgbG8Iivq2IAUhsICwhUIBDgCIB/CYIAPC9IijIkg");
	this.shape.setTransform(-0.3,-0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.6,-45.4,40.7,89.1);
p.frameBounds = [rect];


(lib.accessory_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_accessory_hand_1_img();
	this.instance.setTransform(-22,-45,0.214,0.214);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjriqIAmjEIBRhcIDrgFIBrByIAKCNIibKdIhoADg");
	this.shape.setTransform(-0.7,0.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.3,-45.7,47.3,93);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_3_img();
	this.instance.setTransform(-300,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.curtain_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(600,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.radio_button_0_img();
	this.instance.setTransform(-20,-20,0.222,0.222);

	this.instance_1 = new lib.radio_button_1_img();
	this.instance_1.setTransform(-20,-20,0.222,0.222);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.ParticleGravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gravity_explosion_img();
	this.instance.setTransform(-18,-18,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.blinking_light_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.blinking_light_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_2_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// bg
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-30,-30,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect, null];


(lib.play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.photo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.more_games_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_19_img();
	this.instance.setTransform(-0.4,-0.2,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.4,-0.2,8.1,8);
p.frameBounds = [rect];


(lib.more_games_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_18_img();
	this.instance.setTransform(0,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.1,16.6,27.4);
p.frameBounds = [rect];


(lib.more_games_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_17_img();
	this.instance.setTransform(-0.1,-0.1,0.24,0.24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,-0.1,23.8,24);
p.frameBounds = [rect];


(lib.more_games_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,50);
p.frameBounds = [rect];


(lib.more_games_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_16_img();
	this.instance.setTransform(2.7,-7.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.7,-7.5,41.1,43.2);
p.frameBounds = [rect];


(lib.more_games_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_6_img();
	this.instance.setTransform(-69.8,-64.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.8,-64.1,139.7,128.2);
p.frameBounds = [rect];


(lib.more_games_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_15_img();
	this.instance.setTransform(0,0,0.822,0.822);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,82.2,60);
p.frameBounds = [rect];


(lib.more_games_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_14_img();
	this.instance.setTransform(0.3,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.3,0.1,49.7,67.7);
p.frameBounds = [rect];


(lib.more_games_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_13_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,7.2,7.9);
p.frameBounds = [rect];


(lib.more_games_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_10_img();
	this.instance.setTransform(0,1.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,1.5,133.9,135.4);
p.frameBounds = [rect];


(lib.more_games_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_9_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,133.9,114.5);
p.frameBounds = [rect];


(lib.more_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_8_img();
	this.instance.setTransform(-0.1,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,0,134.7,95.1);
p.frameBounds = [rect];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_7_img();
	this.instance.setTransform(-0.3,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.3,0,134.7,123.1);
p.frameBounds = [rect];


(lib.logotype_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logotype_img();
	this.instance.setTransform(-170,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4CGPQihABAAigIAAnfQAAigChABMAwFAAAQChgBAACgIAAHfQAACgihgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-40,340,80);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-110,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("At5GPQhWABg+g+Qg9g9AAhYIAAl5QAAhYA9g9QA+g+BWABIbzAAQBWgBA+A+QA9A9AABYIAAF5QAABYg9A9Qg+A+hWgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect];


(lib.instruction_1_mc_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.full_screen_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-60,-60,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_small_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_small_buttons_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_large_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_large_buttons_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.beam_light_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0.024,0.494,0.984],-75.1,0,74.9,0).s().p("EgLsAnEMAAAhOHIXZAAMAAABOHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.banner_play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.again_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.redirect_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_redirect_mc();
	this.instance.setTransform(0,210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(220));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAdedIgdgkIgcAkI9OAAMAAAg85MA7VAAAMAAAA85g");
	mask.setTransform(0,5);

	// image_1
	this.instance_1 = new lib.redirect_4_mc();

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39).to({alpha:0.012},15).to({_off:true},1).wait(149).to({_off:false,scaleX:0.5,scaleY:0.5,x:95,y:95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(1));

	// image_2
	this.instance_2 = new lib.redirect_5_mc();
	this.instance_2._off = true;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).wait(55).to({alpha:0.012},15).to({_off:true},1).wait(39).to({_off:false,scaleX:0.5,scaleY:0.5,x:-95,y:-95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(56));

	// image_1
	this.instance_3 = new lib.redirect_4_mc();
	this.instance_3._off = true;

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(94).to({_off:false},0).wait(70).to({_off:true},1).wait(55));

	// bg
	this.instance_4 = new lib.redirect_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(220));

	// hit
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EggyAlgMAAAhK/MBBlAAAMAAABK/g");
	this.shape.setTransform(0,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(220));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,480.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_13_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.25,scaleY:1.25,x:-10},5).to({x:10},10).to({scaleX:1,scaleY:1,x:0},5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-50.3,-63,100.8,126), new cjs.Rectangle(-54.5,-66,105.6,132), new cjs.Rectangle(-58.8,-69,110.4,138), new cjs.Rectangle(-63.2,-72,115.2,144), new cjs.Rectangle(-67.5,-75,120,150), new cjs.Rectangle(-65.4,-75,120,150), new cjs.Rectangle(-63.4,-75,120,150), new cjs.Rectangle(-61.4,-75,120,150), new cjs.Rectangle(-59.5,-75,120,150), new cjs.Rectangle(-57.5,-75,120,150), new cjs.Rectangle(-55.5,-75,120,150), new cjs.Rectangle(-53.5,-75,120,150), new cjs.Rectangle(-51.5,-75,120,150), new cjs.Rectangle(-49.5,-75,120,150), new cjs.Rectangle(-47.5,-75,120,150), new cjs.Rectangle(-47.2,-72,115.2,144), new cjs.Rectangle(-47,-69,110.4,138), new cjs.Rectangle(-46.7,-66,105.6,132), new cjs.Rectangle(-46.4,-63,100.8,126), rect=new cjs.Rectangle(-46,-60,96,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.preloader_16_mc();
	this.instance.setTransform(8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_15_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_14_mc();
	this.instance.setTransform(0,0.1,0.462,0.462,0,0,0,0,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("AntHuQjOjNAAkhQAAkgDOjOQAygyA5gmQCph1DZAAQDaAACqB1QA4AmAzAyQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQBChBBHgxQDbiWEXAAQEYAADbCWQBIAxBBBBQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// decor
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(130,32,0.4,0.4);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(130,-2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(100));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAVCVIgVgYIgUAYIxtAAQg7gBgqgrQgrgqgCg8IAAgFQACg8ArgqQAqgrA7gCIRtAAIAUAaIAVgaIRtAAQA7ACArArQAqAqACA8IAAAFQgCA8gqAqQgrArg7ABg");
	mask.setTransform(130,15);

	// shadow
	this.instance_2 = new lib.preloader_10_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// animation
	this.instance_3 = new lib.preloader_7_mc();
	this.instance_3.setTransform(0,0,0.003,1);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1},99).wait(1));

	// bg
	this.instance_4 = new lib.preloader_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// shadow
	this.instance_5 = new lib.preloader_11_mc();
	this.instance_5.setTransform(-20,-20);
	this.instance_5.alpha = 0.102;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,70);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-525,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-455,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-385,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-315,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-245,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-105.5,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-175,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(525,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(455,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(385,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(315,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(245,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(175,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(105,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(35,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(-35,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-555,-23,1110,46.1);
p.frameBounds = [rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-560,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-490,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-420,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-350,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-280,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-210,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-140,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(-70,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(560,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(490,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(420,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(350,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(280,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(210,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(140,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(70,0);

	this.instance_16 = new lib.preloader_2_mc();
	this.instance_16.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-590,-23,1180,46.1);
p.frameBounds = [rect];


(lib.preloader_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_4_mc();
	this.instance.setTransform(400,50);
	this.instance.alpha = 0.199;

	this.instance_1 = new lib.preloader_4_mc();
	this.instance_1.setTransform(400,550);
	this.instance_1.alpha = 0.199;

	this.instance_2 = new lib.preloader_3_mc();
	this.instance_2.setTransform(400,500);
	this.instance_2.alpha = 0.148;

	this.instance_3 = new lib.preloader_3_mc();
	this.instance_3.setTransform(400,100);
	this.instance_3.alpha = 0.148;

	this.instance_4 = new lib.preloader_4_mc();
	this.instance_4.setTransform(400,450);
	this.instance_4.alpha = 0.102;

	this.instance_5 = new lib.preloader_4_mc();
	this.instance_5.setTransform(400,150);
	this.instance_5.alpha = 0.102;

	this.instance_6 = new lib.preloader_3_mc();
	this.instance_6.setTransform(400,400);
	this.instance_6.alpha = 0.051;

	this.instance_7 = new lib.preloader_3_mc();
	this.instance_7.setTransform(400,200);
	this.instance_7.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_8 = new lib.preloader_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.uhod_za_licom_45 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_78 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(78).call(this.frame_78).wait(1));

	// Слой 3
	this.instance = new lib.blesk2();
	this.instance.setTransform(-49.1,16.5,0.635,0.635,-38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-45.1,y:-14.5},5).to({x:-17.1,y:-1.5},7).to({x:15.9,y:-20.5},8).to({x:8.9,y:-30.5},9).to({x:-10.1},6).to({x:-28.1,y:-34.5},6).to({x:-53.1,y:-25.5},6).to({x:-23.1,y:-4.6},8).to({x:-5.1,y:-0.6},6).to({x:11.9,y:-16.6},5).to({x:93.9,y:8.4,alpha:0.012},11).to({_off:true},1).wait(1));

	// Слой 11
	this.instance_1 = new lib.blesk1();
	this.instance_1.setTransform(-80.8,49.3,0.635,0.635);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(66).to({x:-175.8,y:23.3,alpha:0.012},11).to({_off:true},1).wait(1));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(79));

	// Слой 8
	this.instance_3 = new lib.hero_eyelashes1_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(79));

	// Слой 7
	this.instance_4 = new lib.eyes_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(79));

	// Слой 6
	this.instance_5 = new lib.hero_eyebrows1_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(79));

	// Слой 5
	this.instance_6 = new lib.hero_shadow0_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(79));

	// Слой 4
	this.instance_7 = new lib.hero_lips0();
	this.instance_7.setTransform(-47,-197);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(20).to({_off:false},0).to({alpha:1},38).wait(21));

	// Слой 9
	this.instance_8 = new lib.hero_lips0_2();
	this.instance_8.setTransform(-47,-197);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(48).to({alpha:0.012},15).to({_off:true},1).wait(15));

	// Слой 13
	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_10 = new lib.lokon_curl_rap();
	this.instance_10.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_11 = new lib.rapunzel_fringle3_img();
	this.instance_11.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(79));

	// Слой 2
	this.instance_12 = new lib.head1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_13 = new lib.body4_2_img();
	this.instance_13.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(79));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_44 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.blesk2();
	this.instance.setTransform(-49.1,16.5,0.635,0.635,-38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 11
	this.instance_1 = new lib.blesk1();
	this.instance_1.setTransform(-80.8,49.3,0.635,0.635);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.hero_eyelashes1_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 7
	this.instance_4 = new lib.eyes_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 6
	this.instance_5 = new lib.hero_eyebrows1_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 5
	this.instance_6 = new lib.hero_shadow0_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 9
	this.instance_7 = new lib.hero_lips0_2();
	this.instance_7.setTransform(-47,-197);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 13
	this.instance_8 = new lib.lokon_curl_rap();
	this.instance_8.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_10 = new lib.rapunzel_fringle3_img();
	this.instance_10.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(1));

	// Слой 2
	this.instance_11 = new lib.head1_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_12 = new lib.body4_2_img();
	this.instance_12.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_13 = new lib.lokon_curl_rap();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_43 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 3
	this.instance = new lib.blesk2();
	this.instance.setTransform(89.9,73.4,0.635,0.635);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-38.5,x:-49.1,y:16.5},9).wait(1));

	// Слой 11
	this.instance_1 = new lib.blesk1();
	this.instance_1.setTransform(55.9,85.5,0.635,0.635);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-80.8,y:49.3},9).wait(1));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 8
	this.instance_3 = new lib.hero_eyelashes1_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 7
	this.instance_4 = new lib.eyes_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 6
	this.instance_5 = new lib.hero_eyebrows1_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 5
	this.instance_6 = new lib.hero_shadow0_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 9
	this.instance_7 = new lib.hero_lips0_2();
	this.instance_7.setTransform(-47,-197);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 13
	this.instance_8 = new lib.lokon_curl_rap();
	this.instance_8.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_10 = new lib.rapunzel_fringle3_img();
	this.instance_10.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 2
	this.instance_11 = new lib.head1_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_12 = new lib.body4_2_img();
	this.instance_12.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_13 = new lib.lokon_curl_rap();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_42 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.blesk1();
	this.instance.setTransform(55.9,85.5,0.635,0.635);

	this.instance_1 = new lib.blesk2();
	this.instance_1.setTransform(89.9,73.4,0.635,0.635);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.hero_eyelashes1_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 7
	this.instance_4 = new lib.eyes_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 6
	this.instance_5 = new lib.hero_eyebrows1_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 5
	this.instance_6 = new lib.hero_shadow0_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 9
	this.instance_7 = new lib.hero_lips0_2();
	this.instance_7.setTransform(-47,-197);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 13
	this.instance_8 = new lib.lokon_curl_rap();
	this.instance_8.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_10 = new lib.rapunzel_fringle3_img();
	this.instance_10.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(1));

	// Слой 2
	this.instance_11 = new lib.head1_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_12 = new lib.body4_2_img();
	this.instance_12.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_13 = new lib.lokon_curl_rap();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_38 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.blesk1();
	this.instance.setTransform(55.9,85.5,0.635,0.635);

	this.instance_1 = new lib.blesk2();
	this.instance_1.setTransform(89.9,73.4,0.635,0.635);

	this.instance_2 = new lib.balsam2();
	this.instance_2.setTransform(-20.7,88.9,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.hero_eyebrows1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 5
	this.instance_7 = new lib.hero_shadow0_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 4
	this.instance_8 = new lib.hero_lips0_1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 13
	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_10 = new lib.lokon_curl_rap();
	this.instance_10.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_11 = new lib.rapunzel_fringle3_img();
	this.instance_11.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 2
	this.instance_12 = new lib.head1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_13 = new lib.body4_2_img();
	this.instance_13.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_37 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_109 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(109).call(this.frame_109).wait(1));

	// Слой 17
	this.instance = new lib.sponge();
	this.instance.setTransform(-307.5,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.77,scaleY:0.77,x:-149.6,y:-105},8).to({x:-104.6,y:-116},9).to({x:-125.7,y:-89},10).to({x:-95.7,y:-258},10).to({x:15.3,y:-267},10).to({x:-121.7,y:-258},10).to({x:-51.7,y:-263},9).to({x:-49.7,y:-134},8).to({x:17.3,y:-120},6).to({x:30.3,y:-78},10).to({x:3.8,y:-122},9).to({x:204.8,y:-49,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 16
	this.instance_1 = new lib.ton4();
	this.instance_1.setTransform(-107.7,-113.4,0.32,0.32,122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(8).to({alpha:0.012},15).to({_off:true},1).wait(86));

	// Слой 15
	this.instance_2 = new lib.ton4();
	this.instance_2.setTransform(-60.4,-271.4,0.32,0.32,122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(36).to({alpha:0.012},17).to({_off:true},1).wait(56));

	// Слой 10
	this.instance_3 = new lib.ton4();
	this.instance_3.setTransform(24.6,-120.4,0.32,0.32,122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(86).to({alpha:0.012},12).to({_off:true},1).wait(11));

	// Слой 11
	this.instance_4 = new lib.blesk1();
	this.instance_4.setTransform(55.9,85.5,0.635,0.635);

	this.instance_5 = new lib.blesk2();
	this.instance_5.setTransform(89.9,73.4,0.635,0.635);

	this.instance_6 = new lib.balsam2();
	this.instance_6.setTransform(-20.7,88.9,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(110));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(110));

	// Слой 8
	this.instance_8 = new lib.hero_eyelashes1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(110));

	// Слой 7
	this.instance_9 = new lib.eyes_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(110));

	// Слой 6
	this.instance_10 = new lib.hero_eyebrows1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(110));

	// Слой 5
	this.instance_11 = new lib.hero_shadow0_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(110));

	// Слой 4
	this.instance_12 = new lib.hero_lips0_1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(110));

	// Слой 13
	this.instance_13 = new lib.lokon_curl_rap();
	this.instance_13.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_15 = new lib.rapunzel_fringle3_img();
	this.instance_15.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(110));

	// Слой 3
	this.instance_16 = new lib.head0_1();
	this.instance_16.setTransform(-47,-197);
	this.instance_16.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(9).to({alpha:0.012},90).to({_off:true},1).wait(10));

	// Слой 2
	this.instance_17 = new lib.head1_img();
	this.instance_17.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_18 = new lib.body4_2_img();
	this.instance_18.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_19 = new lib.lokon_curl_rap();
	this.instance_19.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_20 = new lib.lokon_curl_rap();
	this.instance_20.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_21 = new lib.lokon_curl_rap();
	this.instance_21.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_22 = new lib.lokon_curl_rap();
	this.instance_22.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(110));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_36 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_79 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Слой 9
	this.instance = new lib.ton1();
	this.instance.setTransform(144.6,-94.4,1,1,127.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:113.8,x:74.2,y:-95.4},12).to({x:122.2,y:-69.3},8).to({x:-11.8,y:-253.3},13).to({x:35.2,y:-218.3},7).to({x:-56.1,y:-90.3},18).to({x:-11.1,y:-61.4},8).to({rotation:150.8,x:157.9,y:-31.4,alpha:0.012},12).to({_off:true},1).wait(1));

	// Слой 16
	this.instance_1 = new lib.ton4();
	this.instance_1.setTransform(-107.7,-113.4,0.32,0.32,122.5);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(58).to({_off:false},0).to({alpha:1},8).wait(14));

	// Слой 15
	this.instance_2 = new lib.ton4();
	this.instance_2.setTransform(-60.4,-271.4,0.32,0.32,122.5);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(33).to({_off:false},0).to({alpha:1},7).wait(40));

	// Слой 10
	this.instance_3 = new lib.ton4();
	this.instance_3.setTransform(24.6,-120.4,0.32,0.32,122.5);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12).to({_off:false},0).to({alpha:1},8).wait(60));

	// Слой 11
	this.instance_4 = new lib.blesk1();
	this.instance_4.setTransform(55.9,85.5,0.635,0.635);

	this.instance_5 = new lib.blesk2();
	this.instance_5.setTransform(89.9,73.4,0.635,0.635);

	this.instance_6 = new lib.balsam2();
	this.instance_6.setTransform(-20.7,88.9,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(80));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(80));

	// Слой 8
	this.instance_8 = new lib.hero_eyelashes1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(80));

	// Слой 7
	this.instance_9 = new lib.eyes_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(80));

	// Слой 6
	this.instance_10 = new lib.hero_eyebrows1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(80));

	// Слой 5
	this.instance_11 = new lib.hero_shadow0_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(80));

	// Слой 4
	this.instance_12 = new lib.hero_lips0_1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(80));

	// Слой 13
	this.instance_13 = new lib.lokon_curl_rap();
	this.instance_13.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_15 = new lib.rapunzel_fringle3_img();
	this.instance_15.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(80));

	// Слой 3
	this.instance_16 = new lib.head0_1();
	this.instance_16.setTransform(-47,-197);
	this.instance_16.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(80));

	// Слой 2
	this.instance_17 = new lib.head1_img();
	this.instance_17.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_18 = new lib.body4_2_img();
	this.instance_18.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_19 = new lib.lokon_curl_rap();
	this.instance_19.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_20 = new lib.lokon_curl_rap();
	this.instance_20.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_21 = new lib.lokon_curl_rap();
	this.instance_21.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_22 = new lib.lokon_curl_rap();
	this.instance_22.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_35 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 9
	this.instance = new lib.ton1();
	this.instance.setTransform(144.6,-94.4,1,1,127.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 11
	this.instance_1 = new lib.blesk1();
	this.instance_1.setTransform(55.9,85.5,0.635,0.635);

	this.instance_2 = new lib.blesk2();
	this.instance_2.setTransform(89.9,73.4,0.635,0.635);

	this.instance_3 = new lib.balsam2();
	this.instance_3.setTransform(-20.7,88.9,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_4 = new lib.table_img();
	this.instance_4.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 8
	this.instance_5 = new lib.hero_eyelashes1_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 7
	this.instance_6 = new lib.eyes_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 6
	this.instance_7 = new lib.hero_eyebrows1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 5
	this.instance_8 = new lib.hero_shadow0_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 4
	this.instance_9 = new lib.hero_lips0_1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 13
	this.instance_10 = new lib.lokon_curl_rap();
	this.instance_10.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_11 = new lib.lokon_curl_rap();
	this.instance_11.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_12 = new lib.rapunzel_fringle3_img();
	this.instance_12.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(1));

	// Слой 3
	this.instance_13 = new lib.head0_1();
	this.instance_13.setTransform(-47,-197);
	this.instance_13.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 2
	this.instance_14 = new lib.head1_img();
	this.instance_14.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_15 = new lib.body4_2_img();
	this.instance_15.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_18 = new lib.lokon_curl_rap();
	this.instance_18.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_19 = new lib.lokon_curl_rap();
	this.instance_19.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 10
	this.instance = new lib.ton2();
	this.instance.setTransform(168.6,113.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-27.2,x:279.6,y:101.8,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 9
	this.instance_1 = new lib.ton1();
	this.instance_1.setTransform(168.6,4.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:127.5,x:144.6,y:-94.4},8).wait(2));

	// Слой 11
	this.instance_2 = new lib.blesk1();
	this.instance_2.setTransform(55.9,85.5,0.635,0.635);

	this.instance_3 = new lib.blesk2();
	this.instance_3.setTransform(89.9,73.4,0.635,0.635);

	this.instance_4 = new lib.balsam2();
	this.instance_4.setTransform(-20.7,88.9,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 8
	this.instance_6 = new lib.hero_eyelashes1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 7
	this.instance_7 = new lib.eyes_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 6
	this.instance_8 = new lib.hero_eyebrows1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 5
	this.instance_9 = new lib.hero_shadow0_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 4
	this.instance_10 = new lib.hero_lips0_1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 13
	this.instance_11 = new lib.lokon_curl_rap();
	this.instance_11.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_12 = new lib.lokon_curl_rap();
	this.instance_12.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_13 = new lib.rapunzel_fringle3_img();
	this.instance_13.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(10));

	// Слой 3
	this.instance_14 = new lib.head0_1();
	this.instance_14.setTransform(-47,-197);
	this.instance_14.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

	// Слой 2
	this.instance_15 = new lib.head1_img();
	this.instance_15.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_16 = new lib.body4_2_img();
	this.instance_16.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_18 = new lib.lokon_curl_rap();
	this.instance_18.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_19 = new lib.lokon_curl_rap();
	this.instance_19.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_20 = new lib.lokon_curl_rap();
	this.instance_20.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.blesk1();
	this.instance.setTransform(55.9,85.5,0.635,0.635);

	this.instance_1 = new lib.blesk2();
	this.instance_1.setTransform(89.9,73.4,0.635,0.635);

	this.instance_2 = new lib.balsam2();
	this.instance_2.setTransform(-20.7,88.9,0.6,0.6);

	this.instance_3 = new lib.ton3();
	this.instance_3.setTransform(168.6,113.6);

	this.instance_4 = new lib.ton1();
	this.instance_4.setTransform(168.6,33.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 8
	this.instance_6 = new lib.hero_eyelashes1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.eyes_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 6
	this.instance_8 = new lib.hero_eyebrows1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 5
	this.instance_9 = new lib.hero_shadow0_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 4
	this.instance_10 = new lib.hero_lips0_1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 13
	this.instance_11 = new lib.lokon_curl_rap();
	this.instance_11.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_12 = new lib.lokon_curl_rap();
	this.instance_12.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_13 = new lib.rapunzel_fringle3_img();
	this.instance_13.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(1));

	// Слой 3
	this.instance_14 = new lib.head0_1();
	this.instance_14.setTransform(-47,-197);
	this.instance_14.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 2
	this.instance_15 = new lib.head1_img();
	this.instance_15.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_16 = new lib.body4_2_img();
	this.instance_16.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_18 = new lib.lokon_curl_rap();
	this.instance_18.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_19 = new lib.lokon_curl_rap();
	this.instance_19.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_20 = new lib.lokon_curl_rap();
	this.instance_20.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_106 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(106).call(this.frame_106).wait(1));

	// Слой 9
	this.instance = new lib.pincet();
	this.instance.setTransform(-212.7,-171.4,0.471,0.471,42.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:46.7,x:-195.1,y:-191.4},9).to({rotation:59.2,x:-199.1,y:-198.4},2).to({x:-190.7,y:-203.4},2).to({rotation:62.9,x:-193.7,y:-206.4},3).to({rotation:53.7,x:-190.2,y:-193.2},3).to({rotation:61.1,x:-193.7,y:-197.9},2).wait(3).to({x:-190.9,y:-200.9},4).to({rotation:65.4,x:-192,y:-203.9},2).to({x:64.9,y:-199.6},22).to({rotation:0,skewX:-65.4,skewY:114.6,x:98.3,y:-210.1},1).to({skewX:-72.3,skewY:107.7,y:-214.6},3).to({skewX:-65.4,skewY:114.6,y:-210.1},2).to({x:108.1,y:-204.6},3).to({skewX:-72.3,skewY:107.7,x:109.3,y:-209.6},2).to({skewX:-65.4,skewY:114.6,x:108.1,y:-204.6},2).to({x:97.8,y:-202.1},3).to({skewX:-51.9,skewY:128.1,x:93.3,y:-191.1},2).to({skewX:-65.4,skewY:114.6,x:97.8,y:-202.1},3).to({x:105.1,y:-201.6},4).to({skewX:-59.6,skewY:120.4,y:-198.6},3).to({skewX:-65.4,skewY:114.6,y:-201.6},2).to({skewX:-59.4,skewY:120.6,x:107,y:-193.8},3).to({skewX:-45.9,skewY:134.1,x:100.2,y:-183.4},3).to({skewX:-59.4,skewY:120.6,x:107,y:-193.8},3).to({skewX:-27.2,skewY:152.8,x:148,y:-157.8,alpha:0.012},14).to({_off:true},1).wait(1));

	// Слой 11
	this.instance_1 = new lib.blesk1();
	this.instance_1.setTransform(55.9,85.5,0.635,0.635);

	this.instance_2 = new lib.blesk2();
	this.instance_2.setTransform(89.9,73.4,0.635,0.635);

	this.instance_3 = new lib.balsam2();
	this.instance_3.setTransform(-20.7,88.9,0.6,0.6);

	this.instance_4 = new lib.ton3();
	this.instance_4.setTransform(168.6,113.6);

	this.instance_5 = new lib.ton1();
	this.instance_5.setTransform(168.6,33.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(107));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(107));

	// Слой 8
	this.instance_7 = new lib.hero_eyelashes1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(107));

	// Слой 7
	this.instance_8 = new lib.eyes_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(107));

	// Слой 16
	this.instance_9 = new lib.eyebrows_v();
	this.instance_9.setTransform(-158.4,-218.3,0.887,0.887,-51.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10).to({_off:false},0).to({x:-162.7,y:-202.2,alpha:0.012},4).to({_off:true},1).wait(1).to({_off:false,rotation:-21.7,x:-150.2,y:-225.8,alpha:1},0).to({x:-150.7,y:-212.4,alpha:0.012},3).to({_off:true},1).wait(1).to({_off:false,rotation:0,x:-150,y:-220,alpha:1},0).to({x:-151,y:-202.5,alpha:0.012},3).to({_off:true},1).wait(29).to({_off:false,skewY:180,x:49.7,y:-227.3,alpha:1},0).to({x:46.9,y:-208.6,alpha:0.012},3).to({_off:true},1).wait(3).to({_off:false,skewX:51.5,skewY:231.5,x:64.1,y:-217.4,alpha:1},0).to({x:66.9,y:-196.4,alpha:0.012},4).to({_off:true},1).wait(4).to({_off:false,skewX:0,skewY:180,x:55.7,y:-219.2,alpha:1},0).to({x:56.5,y:-190.4,alpha:0.012},5).to({_off:true},1).wait(31));

	// Слой 15
	this.instance_10 = new lib.eyebrows_v();
	this.instance_10.setTransform(-155.5,-222.3,0.887,0.887,-28.2);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10).to({_off:false},0).to({x:-156.2,y:-209.5,alpha:0.012},4).to({_off:true},1).wait(1).to({_off:false,rotation:0,x:-144,y:-228.2,alpha:1},0).to({x:-143.5,y:-214.9,alpha:0.012},3).to({_off:true},1).wait(1).to({_off:false,y:-220,alpha:1},0).to({x:-143.7,y:-209,alpha:0.012},3).to({_off:true},1).wait(1).to({_off:false,rotation:-51.5,x:-154.1,y:-216.1,alpha:1},0).to({x:-157.1,y:-207.2,alpha:0.012},3).to({_off:true},1).wait(24).to({_off:false,rotation:0,skewX:21.7,skewY:-158.3,x:56,y:-224.9,alpha:1},0).to({x:53.7,y:-200.9,alpha:0.012},3).to({_off:true},1).wait(3).to({_off:false,skewX:28.2,skewY:-151.8,x:61.2,y:-221.4,alpha:1},0).to({x:63.7,y:-190.1,alpha:0.012},4).to({_off:true},1).wait(4).to({_off:false,skewX:0,skewY:-180,x:49.2,y:-219.2,alpha:1},0).to({x:50.2,y:-197.4,alpha:0.012},5).to({_off:true},1).wait(4).to({_off:false,skewX:51.5,skewY:-128.5,x:59.9,y:-215.2,alpha:1},0).to({x:62.6,y:-200.9,alpha:0.012},5).to({_off:true},1).wait(21));

	// Слой 10
	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(-150,-220,0.887,0.887);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-143.5,-220,0.887,0.887);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22,p:{rotation:-28.2,x:-155.5,y:-222.3}},{t:this.instance_21,p:{rotation:0,x:-143.5,y:-220}},{t:this.instance_20,p:{x:-150}},{t:this.instance_19,p:{rotation:-51.5,x:-154.1,y:-216.1}},{t:this.instance_18,p:{x:-158.4,y:-218.3}},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13,p:{x:55.7}},{t:this.instance_12,p:{skewX:51.5,skewY:-128.5,x:59.9,y:-215.2}},{t:this.instance_11,p:{x:64.1,y:-217.4}}]}).to({state:[{t:this.instance_22,p:{rotation:0,x:-144,y:-228.2}},{t:this.instance_21,p:{rotation:-21.7,x:-150.2,y:-225.8}},{t:this.instance_20,p:{x:-143.5}},{t:this.instance_19,p:{rotation:0,x:-150,y:-220}},{t:this.instance_18,p:{x:-154.1,y:-216.1}},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13,p:{x:55.7}},{t:this.instance_12,p:{skewX:51.5,skewY:-128.5,x:59.9,y:-215.2}},{t:this.instance_11,p:{x:64.1,y:-217.4}}]},10).to({state:[{t:this.instance_20,p:{x:-143.5}},{t:this.instance_19,p:{rotation:0,x:-150,y:-220}},{t:this.instance_18,p:{x:-154.1,y:-216.1}},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13,p:{x:55.7}},{t:this.instance_12,p:{skewX:51.5,skewY:-128.5,x:59.9,y:-215.2}},{t:this.instance_11,p:{x:64.1,y:-217.4}}]},6).to({state:[{t:this.instance_18,p:{x:-154.1,y:-216.1}},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13,p:{x:55.7}},{t:this.instance_12,p:{skewX:51.5,skewY:-128.5,x:59.9,y:-215.2}},{t:this.instance_11,p:{x:64.1,y:-217.4}}]},5).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13,p:{x:55.7}},{t:this.instance_12,p:{skewX:51.5,skewY:-128.5,x:59.9,y:-215.2}},{t:this.instance_11,p:{x:64.1,y:-217.4}}]},5).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13,p:{x:55.7}},{t:this.instance_12,p:{skewX:51.5,skewY:-128.5,x:59.9,y:-215.2}},{t:this.instance_11,p:{x:64.1,y:-217.4}}]},28).to({state:[{t:this.instance_13,p:{x:49.2}},{t:this.instance_12,p:{skewX:0,skewY:180,x:55.7,y:-219.2}},{t:this.instance_11,p:{x:59.9,y:-215.2}}]},7).to({state:[{t:this.instance_11,p:{x:59.9,y:-215.2}}]},9).to({state:[]},10).wait(27));

	// Слой 6
	this.instance_25 = new lib.hero_eyebrows1_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(107));

	// Слой 5
	this.instance_26 = new lib.hero_shadow0_img();
	this.instance_26.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(107));

	// Слой 4
	this.instance_27 = new lib.hero_lips0_1_img();
	this.instance_27.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(107));

	// Слой 13
	this.instance_28 = new lib.lokon_curl_rap();
	this.instance_28.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_29 = new lib.lokon_curl_rap();
	this.instance_29.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_30 = new lib.rapunzel_fringle3_img();
	this.instance_30.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_30},{t:this.instance_29},{t:this.instance_28}]}).wait(107));

	// Слой 3
	this.instance_31 = new lib.head0_1();
	this.instance_31.setTransform(-47,-197);
	this.instance_31.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(107));

	// Слой 2
	this.instance_32 = new lib.head1_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_33 = new lib.body4_2_img();
	this.instance_33.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_34 = new lib.lokon_curl_rap();
	this.instance_34.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_35 = new lib.lokon_curl_rap();
	this.instance_35.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32}]}).wait(107));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 9
	this.instance = new lib.pincet();
	this.instance.setTransform(-113.6,111.6,0.471,0.471,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:42.2,x:-212.7,y:-171.4},9).wait(1));

	// Слой 11
	this.instance_1 = new lib.blesk1();
	this.instance_1.setTransform(55.9,85.5,0.635,0.635);

	this.instance_2 = new lib.blesk2();
	this.instance_2.setTransform(89.9,73.4,0.635,0.635);

	this.instance_3 = new lib.balsam2();
	this.instance_3.setTransform(-20.7,88.9,0.6,0.6);

	this.instance_4 = new lib.ton3();
	this.instance_4.setTransform(168.6,113.6);

	this.instance_5 = new lib.ton1();
	this.instance_5.setTransform(168.6,33.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 8
	this.instance_7 = new lib.hero_eyelashes1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 7
	this.instance_8 = new lib.eyes_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 10
	this.instance_9 = new lib.eyebrows_v();
	this.instance_9.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_10 = new lib.eyebrows_v();
	this.instance_10.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(-150,-220,0.887,0.887);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(-143.5,-220,0.887,0.887);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 6
	this.instance_23 = new lib.hero_eyebrows1_img();
	this.instance_23.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(10));

	// Слой 5
	this.instance_24 = new lib.hero_shadow0_img();
	this.instance_24.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(10));

	// Слой 4
	this.instance_25 = new lib.hero_lips0_1_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(10));

	// Слой 13
	this.instance_26 = new lib.lokon_curl_rap();
	this.instance_26.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_27 = new lib.lokon_curl_rap();
	this.instance_27.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_28 = new lib.rapunzel_fringle3_img();
	this.instance_28.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(10));

	// Слой 3
	this.instance_29 = new lib.head0_1();
	this.instance_29.setTransform(-47,-197);
	this.instance_29.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(10));

	// Слой 2
	this.instance_30 = new lib.head1_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_31 = new lib.body4_2_img();
	this.instance_31.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_32 = new lib.lokon_curl_rap();
	this.instance_32.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_34 = new lib.lokon_curl_rap();
	this.instance_34.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_35 = new lib.lokon_curl_rap();
	this.instance_35.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.blesk1();
	this.instance.setTransform(55.9,85.5,0.635,0.635);

	this.instance_1 = new lib.blesk2();
	this.instance_1.setTransform(89.9,73.4,0.635,0.635);

	this.instance_2 = new lib.balsam2();
	this.instance_2.setTransform(-20.7,88.9,0.6,0.6);

	this.instance_3 = new lib.ton3();
	this.instance_3.setTransform(168.6,113.6);

	this.instance_4 = new lib.pincet();
	this.instance_4.setTransform(-113.6,111.6,0.471,0.471,71.5);

	this.instance_5 = new lib.ton1();
	this.instance_5.setTransform(168.6,33.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 8
	this.instance_7 = new lib.hero_eyelashes1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 7
	this.instance_8 = new lib.eyes_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 10
	this.instance_9 = new lib.eyebrows_v();
	this.instance_9.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_10 = new lib.eyebrows_v();
	this.instance_10.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(-150,-220,0.887,0.887);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(-143.5,-220,0.887,0.887);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 6
	this.instance_23 = new lib.hero_eyebrows1_img();
	this.instance_23.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(1));

	// Слой 5
	this.instance_24 = new lib.hero_shadow0_img();
	this.instance_24.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(1));

	// Слой 4
	this.instance_25 = new lib.hero_lips0_1_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

	// Слой 13
	this.instance_26 = new lib.lokon_curl_rap();
	this.instance_26.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_27 = new lib.lokon_curl_rap();
	this.instance_27.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_28 = new lib.rapunzel_fringle3_img();
	this.instance_28.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(1));

	// Слой 3
	this.instance_29 = new lib.head0_1();
	this.instance_29.setTransform(-47,-197);
	this.instance_29.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(1));

	// Слой 2
	this.instance_30 = new lib.head1_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_31 = new lib.body4_2_img();
	this.instance_31.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_32 = new lib.lokon_curl_rap();
	this.instance_32.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_34 = new lib.lokon_curl_rap();
	this.instance_34.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_35 = new lib.lokon_curl_rap();
	this.instance_35.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_40 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(40).call(this.frame_40).wait(1));

	// Слой 11
	this.instance = new lib.blesk1();
	this.instance.setTransform(55.9,85.5,0.635,0.635);

	this.instance_1 = new lib.blesk2();
	this.instance_1.setTransform(89.9,73.4,0.635,0.635);

	this.instance_2 = new lib.balsam2();
	this.instance_2.setTransform(-20.7,88.9,0.6,0.6);

	this.instance_3 = new lib.ton3();
	this.instance_3.setTransform(168.6,113.6);

	this.instance_4 = new lib.pincet();
	this.instance_4.setTransform(-113.6,111.6,0.471,0.471,71.5);

	this.instance_5 = new lib.ton1();
	this.instance_5.setTransform(168.6,33.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(41));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(41));

	// Слой 8
	this.instance_7 = new lib.hero_eyelashes1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(41));

	// Слой 7
	this.instance_8 = new lib.eyes_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(41));

	// Слой 17
	this.instance_9 = new lib.podglaz_2();
	this.instance_9.setTransform(66.3,-108.4,0.365,0.365);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({rotation:-7.4,x:29.3,y:-148.4},5).wait(24).to({rotation:-29.6,x:64.3,y:-111.8,alpha:0.012},10).to({_off:true},1).wait(1));

	// Слой 16
	this.instance_10 = new lib.podglaz_2();
	this.instance_10.setTransform(-156.3,-105.4,0.365,0.365,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({skewX:4.5,skewY:184.5,x:-120.9,y:-148.2},5).wait(24).to({skewX:33.2,skewY:213.2,x:-171.9,y:-110.2,alpha:0.012},10).to({_off:true},1).wait(1));

	// Слой 10
	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(-150,-220,0.887,0.887);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-143.5,-220,0.887,0.887);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(41));

	// Слой 6
	this.instance_25 = new lib.hero_eyebrows1_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(41));

	// Слой 5
	this.instance_26 = new lib.hero_shadow0_img();
	this.instance_26.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(41));

	// Слой 4
	this.instance_27 = new lib.hero_lips0_1_img();
	this.instance_27.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(41));

	// Слой 9
	this.instance_28 = new lib.hero_sin();
	this.instance_28.setTransform(-47,-197);

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(5).to({alpha:0.012},24).to({_off:true},1).wait(11));

	// Слой 13
	this.instance_29 = new lib.lokon_curl_rap();
	this.instance_29.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_30 = new lib.lokon_curl_rap();
	this.instance_30.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_31 = new lib.rapunzel_fringle3_img();
	this.instance_31.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29}]}).wait(41));

	// Слой 3
	this.instance_32 = new lib.head0_1();
	this.instance_32.setTransform(-47,-197);
	this.instance_32.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(41));

	// Слой 2
	this.instance_33 = new lib.head1_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_34 = new lib.body4_2_img();
	this.instance_34.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_35 = new lib.lokon_curl_rap();
	this.instance_35.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_38 = new lib.lokon_curl_rap();
	this.instance_38.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_38},{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.instance_34},{t:this.instance_33}]}).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 17
	this.instance = new lib.podglaz_2();
	this.instance.setTransform(66.3,-108.4,0.365,0.365);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 16
	this.instance_1 = new lib.podglaz_2();
	this.instance_1.setTransform(-156.3,-105.4,0.365,0.365,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 11
	this.instance_2 = new lib.blesk1();
	this.instance_2.setTransform(55.9,85.5,0.635,0.635);

	this.instance_3 = new lib.blesk2();
	this.instance_3.setTransform(89.9,73.4,0.635,0.635);

	this.instance_4 = new lib.balsam2();
	this.instance_4.setTransform(-20.7,88.9,0.6,0.6);

	this.instance_5 = new lib.ton3();
	this.instance_5.setTransform(168.6,113.6);

	this.instance_6 = new lib.pincet();
	this.instance_6.setTransform(-113.6,111.6,0.471,0.471,71.5);

	this.instance_7 = new lib.ton1();
	this.instance_7.setTransform(168.6,33.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 14
	this.instance_8 = new lib.table_img();
	this.instance_8.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 8
	this.instance_9 = new lib.hero_eyelashes1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 7
	this.instance_10 = new lib.eyes_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 10
	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(-150,-220,0.887,0.887);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-143.5,-220,0.887,0.887);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(1));

	// Слой 6
	this.instance_25 = new lib.hero_eyebrows1_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

	// Слой 5
	this.instance_26 = new lib.hero_shadow0_img();
	this.instance_26.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(1));

	// Слой 4
	this.instance_27 = new lib.hero_lips0_1_img();
	this.instance_27.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(1));

	// Слой 9
	this.instance_28 = new lib.hero_sin_img();
	this.instance_28.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(1));

	// Слой 13
	this.instance_29 = new lib.lokon_curl_rap();
	this.instance_29.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_30 = new lib.lokon_curl_rap();
	this.instance_30.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_31 = new lib.rapunzel_fringle3_img();
	this.instance_31.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29}]}).wait(1));

	// Слой 3
	this.instance_32 = new lib.head0_1();
	this.instance_32.setTransform(-47,-197);
	this.instance_32.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(1));

	// Слой 2
	this.instance_33 = new lib.head1_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_34 = new lib.body4_2_img();
	this.instance_34.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_35 = new lib.lokon_curl_rap();
	this.instance_35.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_38 = new lib.lokon_curl_rap();
	this.instance_38.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_38},{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.instance_34},{t:this.instance_33}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 17
	this.instance = new lib.podglaz_2();
	this.instance.setTransform(-245.8,107.6,0.365,0.365);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:66.3,y:-108.4},9).wait(1));

	// Слой 16
	this.instance_1 = new lib.podglaz_2();
	this.instance_1.setTransform(-245.8,107.6,0.365,0.365);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-156.3,y:-105.4},8).to({skewY:180},1).wait(1));

	// Слой 15
	this.instance_2 = new lib.podglaz_1();
	this.instance_2.setTransform(-247.1,107.9,0.365,0.365);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:32.7,x:-316.1,y:192.4,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 11
	this.instance_3 = new lib.blesk1();
	this.instance_3.setTransform(55.9,85.5,0.635,0.635);

	this.instance_4 = new lib.blesk2();
	this.instance_4.setTransform(89.9,73.4,0.635,0.635);

	this.instance_5 = new lib.balsam2();
	this.instance_5.setTransform(-20.7,88.9,0.6,0.6);

	this.instance_6 = new lib.ton3();
	this.instance_6.setTransform(168.6,113.6);

	this.instance_7 = new lib.pincet();
	this.instance_7.setTransform(-113.6,111.6,0.471,0.471,71.5);

	this.instance_8 = new lib.ton1();
	this.instance_8.setTransform(168.6,33.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

	// Слой 14
	this.instance_9 = new lib.table_img();
	this.instance_9.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 8
	this.instance_10 = new lib.hero_eyelashes1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 7
	this.instance_11 = new lib.eyes_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 10
	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-150,-220,0.887,0.887);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-143.5,-220,0.887,0.887);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(10));

	// Слой 6
	this.instance_26 = new lib.hero_eyebrows1_img();
	this.instance_26.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(10));

	// Слой 5
	this.instance_27 = new lib.hero_shadow0_img();
	this.instance_27.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(10));

	// Слой 4
	this.instance_28 = new lib.hero_lips0_1_img();
	this.instance_28.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(10));

	// Слой 9
	this.instance_29 = new lib.hero_sin_img();
	this.instance_29.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(10));

	// Слой 13
	this.instance_30 = new lib.lokon_curl_rap();
	this.instance_30.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_31 = new lib.lokon_curl_rap();
	this.instance_31.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_32 = new lib.rapunzel_fringle3_img();
	this.instance_32.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_32},{t:this.instance_31},{t:this.instance_30}]}).wait(10));

	// Слой 3
	this.instance_33 = new lib.head0_1();
	this.instance_33.setTransform(-47,-197);
	this.instance_33.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(10));

	// Слой 2
	this.instance_34 = new lib.head1_img();
	this.instance_34.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_35 = new lib.body4_2_img();
	this.instance_35.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_38 = new lib.lokon_curl_rap();
	this.instance_38.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_39},{t:this.instance_38},{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.instance_34}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.blesk1();
	this.instance.setTransform(55.9,85.5,0.635,0.635);

	this.instance_1 = new lib.blesk2();
	this.instance_1.setTransform(89.9,73.4,0.635,0.635);

	this.instance_2 = new lib.balsam2();
	this.instance_2.setTransform(-20.7,88.9,0.6,0.6);

	this.instance_3 = new lib.ton3();
	this.instance_3.setTransform(168.6,113.6);

	this.instance_4 = new lib.pincet();
	this.instance_4.setTransform(-113.6,111.6,0.471,0.471,71.5);

	this.instance_5 = new lib.podglaz_2();
	this.instance_5.setTransform(-245.8,107.6,0.365,0.365);

	this.instance_6 = new lib.podglaz_1();
	this.instance_6.setTransform(-247.1,107.9,0.365,0.365);

	this.instance_7 = new lib.ton1();
	this.instance_7.setTransform(168.6,33.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_8 = new lib.table_img();
	this.instance_8.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 8
	this.instance_9 = new lib.hero_eyelashes1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 7
	this.instance_10 = new lib.eyes_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 10
	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(-150,-220,0.887,0.887);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-143.5,-220,0.887,0.887);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(1));

	// Слой 6
	this.instance_25 = new lib.hero_eyebrows1_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

	// Слой 5
	this.instance_26 = new lib.hero_shadow0_img();
	this.instance_26.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(1));

	// Слой 4
	this.instance_27 = new lib.hero_lips0_1_img();
	this.instance_27.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(1));

	// Слой 9
	this.instance_28 = new lib.hero_sin_img();
	this.instance_28.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(1));

	// Слой 13
	this.instance_29 = new lib.lokon_curl_rap();
	this.instance_29.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_30 = new lib.lokon_curl_rap();
	this.instance_30.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_31 = new lib.rapunzel_fringle3_img();
	this.instance_31.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29}]}).wait(1));

	// Слой 3
	this.instance_32 = new lib.head0_1();
	this.instance_32.setTransform(-47,-197);
	this.instance_32.alpha = 0.398;

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(1));

	// Слой 2
	this.instance_33 = new lib.head1_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_34 = new lib.body4_2_img();
	this.instance_34.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_35 = new lib.lokon_curl_rap();
	this.instance_35.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_38 = new lib.lokon_curl_rap();
	this.instance_38.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_38},{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.instance_34},{t:this.instance_33}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 15
	this.instance = new lib.balsam1();
	this.instance.setTransform(65.6,-220.4,1,1,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 14
	this.instance_1 = new lib.table_img();
	this.instance_1.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.hero_eyelashes1_img();
	this.instance_2.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 7
	this.instance_3 = new lib.eyes_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.eyebrows_v();
	this.instance_4.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_5 = new lib.eyebrows_v();
	this.instance_5.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_6 = new lib.eyebrows_v();
	this.instance_6.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_7 = new lib.eyebrows_v();
	this.instance_7.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_8 = new lib.eyebrows_v();
	this.instance_8.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_9 = new lib.eyebrows_v();
	this.instance_9.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_10 = new lib.eyebrows_v();
	this.instance_10.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(-150,-220,0.887,0.887);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(-143.5,-220,0.887,0.887);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 6
	this.instance_18 = new lib.hero_eyebrows1_img();
	this.instance_18.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(1));

	// Слой 5
	this.instance_19 = new lib.hero_shadow0_img();
	this.instance_19.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(1));

	// Слой 4
	this.instance_20 = new lib.hero_lips0_1_img();
	this.instance_20.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(1));

	// Слой 9
	this.instance_21 = new lib.hero_sin_img();
	this.instance_21.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(1));

	// Слой 13
	this.instance_22 = new lib.lokon_curl_rap();
	this.instance_22.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_23 = new lib.lokon_curl_rap();
	this.instance_23.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_24 = new lib.rapunzel_fringle3_img();
	this.instance_24.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22}]}).wait(1));

	// Слой 3
	this.instance_25 = new lib.head0_1_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

	// Слой 2
	this.instance_26 = new lib.head1_img();
	this.instance_26.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_27 = new lib.body4_2_img();
	this.instance_27.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_28 = new lib.lokon_curl_rap();
	this.instance_28.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_29 = new lib.lokon_curl_rap();
	this.instance_29.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_30 = new lib.lokon_curl_rap();
	this.instance_30.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_31 = new lib.lokon_curl_rap();
	this.instance_31.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 15
	this.instance = new lib.balsam1();
	this.instance.setTransform(101.4,56.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-20,x:65.6,y:-220.4},9).wait(1));

	// Слой 14
	this.instance_1 = new lib.table_img();
	this.instance_1.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 8
	this.instance_2 = new lib.hero_eyelashes1_img();
	this.instance_2.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 7
	this.instance_3 = new lib.eyes_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 10
	this.instance_4 = new lib.eyebrows_v();
	this.instance_4.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_5 = new lib.eyebrows_v();
	this.instance_5.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_6 = new lib.eyebrows_v();
	this.instance_6.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_7 = new lib.eyebrows_v();
	this.instance_7.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_8 = new lib.eyebrows_v();
	this.instance_8.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_9 = new lib.eyebrows_v();
	this.instance_9.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_10 = new lib.eyebrows_v();
	this.instance_10.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(-150,-220,0.887,0.887);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(-143.5,-220,0.887,0.887);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 6
	this.instance_18 = new lib.hero_eyebrows1_img();
	this.instance_18.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(10));

	// Слой 5
	this.instance_19 = new lib.hero_shadow0_img();
	this.instance_19.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(10));

	// Слой 4
	this.instance_20 = new lib.hero_lips0_1_img();
	this.instance_20.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(10));

	// Слой 9
	this.instance_21 = new lib.hero_sin_img();
	this.instance_21.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(10));

	// Слой 13
	this.instance_22 = new lib.lokon_curl_rap();
	this.instance_22.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_23 = new lib.lokon_curl_rap();
	this.instance_23.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_24 = new lib.rapunzel_fringle3_img();
	this.instance_24.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22}]}).wait(10));

	// Слой 3
	this.instance_25 = new lib.head0_1_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(10));

	// Слой 2
	this.instance_26 = new lib.head1_img();
	this.instance_26.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_27 = new lib.body4_2_img();
	this.instance_27.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_28 = new lib.lokon_curl_rap();
	this.instance_28.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_29 = new lib.lokon_curl_rap();
	this.instance_29.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_30 = new lib.lokon_curl_rap();
	this.instance_30.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_31 = new lib.lokon_curl_rap();
	this.instance_31.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 15
	this.instance = new lib.balsam1();
	this.instance.setTransform(101.4,56.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 14
	this.instance_1 = new lib.table_img();
	this.instance_1.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.hero_eyelashes1_img();
	this.instance_2.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 7
	this.instance_3 = new lib.eyes_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.eyebrows_v();
	this.instance_4.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_5 = new lib.eyebrows_v();
	this.instance_5.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_6 = new lib.eyebrows_v();
	this.instance_6.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_7 = new lib.eyebrows_v();
	this.instance_7.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_8 = new lib.eyebrows_v();
	this.instance_8.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_9 = new lib.eyebrows_v();
	this.instance_9.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_10 = new lib.eyebrows_v();
	this.instance_10.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(-150,-220,0.887,0.887);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(-143.5,-220,0.887,0.887);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 6
	this.instance_18 = new lib.hero_eyebrows1_img();
	this.instance_18.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(1));

	// Слой 5
	this.instance_19 = new lib.hero_shadow0_img();
	this.instance_19.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(1));

	// Слой 4
	this.instance_20 = new lib.hero_lips0_1_img();
	this.instance_20.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(1));

	// Слой 9
	this.instance_21 = new lib.hero_sin_img();
	this.instance_21.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(1));

	// Слой 13
	this.instance_22 = new lib.lokon_curl_rap();
	this.instance_22.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_23 = new lib.lokon_curl_rap();
	this.instance_23.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_24 = new lib.rapunzel_fringle3_img();
	this.instance_24.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22}]}).wait(1));

	// Слой 3
	this.instance_25 = new lib.head0_1_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(1));

	// Слой 2
	this.instance_26 = new lib.head1_img();
	this.instance_26.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_27 = new lib.body4_2_img();
	this.instance_27.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_28 = new lib.lokon_curl_rap();
	this.instance_28.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_29 = new lib.lokon_curl_rap();
	this.instance_29.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_30 = new lib.lokon_curl_rap();
	this.instance_30.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_31 = new lib.lokon_curl_rap();
	this.instance_31.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 16
	this.instance = new lib.balsam3();
	this.instance.setTransform(116.8,-127.2,0.575,0.575,-15.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.hero_eyelashes1_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 7
	this.instance_4 = new lib.eyes_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 11
	this.instance_5 = new lib.prish2();
	this.instance_5.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_6 = new lib.prish2();
	this.instance_6.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_7 = new lib.prish2();
	this.instance_7.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_8 = new lib.prish2();
	this.instance_8.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_9 = new lib.prish2();
	this.instance_9.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_10 = new lib.prish2();
	this.instance_10.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_11 = new lib.prish2();
	this.instance_11.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_12 = new lib.prish2();
	this.instance_12.setTransform(-53,-279.5,0.887,0.887);

	this.instance_13 = new lib.prish2();
	this.instance_13.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// Слой 10
	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-150,-220,0.887,0.887);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-143.5,-220,0.887,0.887);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(1));

	// Слой 6
	this.instance_28 = new lib.hero_eyebrows1_img();
	this.instance_28.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(1));

	// Слой 5
	this.instance_29 = new lib.hero_shadow0_img();
	this.instance_29.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(1));

	// Слой 4
	this.instance_30 = new lib.hero_lips0_1_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(1));

	// Слой 9
	this.instance_31 = new lib.hero_sin_img();
	this.instance_31.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(1));

	// Слой 13
	this.instance_32 = new lib.lokon_curl_rap();
	this.instance_32.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_34 = new lib.rapunzel_fringle3_img();
	this.instance_34.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_34},{t:this.instance_33},{t:this.instance_32}]}).wait(1));

	// Слой 3
	this.instance_35 = new lib.head0_1_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(1));

	// Слой 2
	this.instance_36 = new lib.head1_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_37 = new lib.body4_2_img();
	this.instance_37.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_38 = new lib.lokon_curl_rap();
	this.instance_38.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37},{t:this.instance_36}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 16
	this.instance = new lib.balsam3();
	this.instance.setTransform(34.5,75.7,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-15.7,x:116.8,y:-127.2},9).wait(1));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 8
	this.instance_3 = new lib.hero_eyelashes1_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 7
	this.instance_4 = new lib.eyes_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 11
	this.instance_5 = new lib.prish2();
	this.instance_5.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_6 = new lib.prish2();
	this.instance_6.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_7 = new lib.prish2();
	this.instance_7.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_8 = new lib.prish2();
	this.instance_8.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_9 = new lib.prish2();
	this.instance_9.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_10 = new lib.prish2();
	this.instance_10.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_11 = new lib.prish2();
	this.instance_11.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_12 = new lib.prish2();
	this.instance_12.setTransform(-53,-279.5,0.887,0.887);

	this.instance_13 = new lib.prish2();
	this.instance_13.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 10
	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-150,-220,0.887,0.887);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-143.5,-220,0.887,0.887);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(10));

	// Слой 6
	this.instance_28 = new lib.hero_eyebrows1_img();
	this.instance_28.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(10));

	// Слой 5
	this.instance_29 = new lib.hero_shadow0_img();
	this.instance_29.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(10));

	// Слой 4
	this.instance_30 = new lib.hero_lips0_1_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(10));

	// Слой 9
	this.instance_31 = new lib.hero_sin_img();
	this.instance_31.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(10));

	// Слой 13
	this.instance_32 = new lib.lokon_curl_rap();
	this.instance_32.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_34 = new lib.rapunzel_fringle3_img();
	this.instance_34.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_34},{t:this.instance_33},{t:this.instance_32}]}).wait(10));

	// Слой 3
	this.instance_35 = new lib.head0_1_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(10));

	// Слой 2
	this.instance_36 = new lib.head1_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_37 = new lib.body4_2_img();
	this.instance_37.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_38 = new lib.lokon_curl_rap();
	this.instance_38.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37},{t:this.instance_36}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 15
	this.instance = new lib.balsam1();
	this.instance.setTransform(101.4,56.6);

	this.instance_1 = new lib.balsam3();
	this.instance_1.setTransform(34.5,75.7,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.hero_eyelashes1_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 7
	this.instance_4 = new lib.eyes_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 11
	this.instance_5 = new lib.prish2();
	this.instance_5.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_6 = new lib.prish2();
	this.instance_6.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_7 = new lib.prish2();
	this.instance_7.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_8 = new lib.prish2();
	this.instance_8.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_9 = new lib.prish2();
	this.instance_9.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_10 = new lib.prish2();
	this.instance_10.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_11 = new lib.prish2();
	this.instance_11.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_12 = new lib.prish2();
	this.instance_12.setTransform(-53,-279.5,0.887,0.887);

	this.instance_13 = new lib.prish2();
	this.instance_13.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// Слой 10
	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-150,-220,0.887,0.887);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-143.5,-220,0.887,0.887);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(1));

	// Слой 6
	this.instance_28 = new lib.hero_eyebrows1_img();
	this.instance_28.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(1));

	// Слой 5
	this.instance_29 = new lib.hero_shadow0_img();
	this.instance_29.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(1));

	// Слой 4
	this.instance_30 = new lib.hero_lips0_1_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(1));

	// Слой 9
	this.instance_31 = new lib.hero_sin_img();
	this.instance_31.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(1));

	// Слой 13
	this.instance_32 = new lib.lokon_curl_rap();
	this.instance_32.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_34 = new lib.rapunzel_fringle3_img();
	this.instance_34.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_34},{t:this.instance_33},{t:this.instance_32}]}).wait(1));

	// Слой 3
	this.instance_35 = new lib.head0_1_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(1));

	// Слой 2
	this.instance_36 = new lib.head1_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_37 = new lib.body4_2_img();
	this.instance_37.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_38 = new lib.lokon_curl_rap();
	this.instance_38.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37},{t:this.instance_36}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_39 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(39).call(this.frame_39).wait(1));

	// Слой 16
	this.instance = new lib.prishedavka();
	this.instance.setTransform(113.7,-81.1,0.462,0.462,-60.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:74.8,y:-83.1},7).to({scaleY:0.4,x:66.5,y:-87.1},3).to({scaleY:0.46,x:74.8,y:-83.1},3).to({rotation:-50.5,x:77.8,y:-43.7},11).to({scaleY:0.42,x:73.2,y:-46.8},4).to({scaleY:0.46,x:77.8,y:-43.7},3).to({rotation:-43,x:187.8,y:-73.1,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.instance_2 = new lib.balsam3();
	this.instance_2.setTransform(34.5,75.7,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(40));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(40));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(40));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(40));

	// Слой 11
	this.instance_6 = new lib.prish2();
	this.instance_6.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_7 = new lib.prish2();
	this.instance_7.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_8 = new lib.prish1();
	this.instance_8.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_10 = new lib.prish2();
	this.instance_10.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_11 = new lib.prish2();
	this.instance_11.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_12 = new lib.prish2();
	this.instance_12.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_13 = new lib.prish2();
	this.instance_13.setTransform(-53,-279.5,0.887,0.887);

	this.instance_14 = new lib.prish2();
	this.instance_14.setTransform(-88.7,-245.8,0.887,0.887);

	this.instance_15 = new lib.prish2();
	this.instance_15.setTransform(-88.7,-245.8,0.887,0.887);

	this.instance_16 = new lib.prish2();
	this.instance_16.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14,p:{x:-88.7,y:-245.8}},{t:this.instance_13,p:{x:-53,y:-279.5}},{t:this.instance_12,p:{x:0.7,y:-250.7,scaleX:0.887,scaleY:0.887}},{t:this.instance_11,p:{scaleX:0.887,scaleY:0.887,x:-125.7,y:-121.1}},{t:this.instance_10,p:{scaleX:0.616,scaleY:0.616,x:-132.8,y:-85.6}},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).to({state:[{t:this.instance_15,p:{x:-88.7,y:-245.8}},{t:this.instance_14,p:{x:-53,y:-279.5}},{t:this.instance_13,p:{x:0.7,y:-250.7}},{t:this.instance_12,p:{x:-125.7,y:-121.1,scaleX:0.887,scaleY:0.887}},{t:this.instance_11,p:{scaleX:0.616,scaleY:0.616,x:-132.8,y:-85.6}},{t:this.instance_10,p:{scaleX:0.887,scaleY:0.887,x:15.8,y:-116.2}},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]},10).to({state:[{t:this.instance_16},{t:this.instance_15,p:{x:-53,y:-279.5}},{t:this.instance_14,p:{x:0.7,y:-250.7}},{t:this.instance_13,p:{x:-125.7,y:-121.1}},{t:this.instance_12,p:{x:-132.8,y:-85.6,scaleX:0.616,scaleY:0.616}},{t:this.instance_11,p:{scaleX:0.887,scaleY:0.887,x:15.8,y:-116.2}},{t:this.instance_10,p:{scaleX:0.641,scaleY:0.641,x:27.3,y:-85.2}},{t:this.instance_7},{t:this.instance_6}]},18).wait(12));

	// Слой 10
	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-150,-220,0.887,0.887);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-143.5,-220,0.887,0.887);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(40));

	// Слой 6
	this.instance_31 = new lib.hero_eyebrows1_img();
	this.instance_31.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(40));

	// Слой 5
	this.instance_32 = new lib.hero_shadow0_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(40));

	// Слой 4
	this.instance_33 = new lib.hero_lips0_1_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(40));

	// Слой 9
	this.instance_34 = new lib.hero_sin_img();
	this.instance_34.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(40));

	// Слой 13
	this.instance_35 = new lib.lokon_curl_rap();
	this.instance_35.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_37 = new lib.rapunzel_fringle3_img();
	this.instance_37.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_37},{t:this.instance_36},{t:this.instance_35}]}).wait(40));

	// Слой 3
	this.instance_38 = new lib.head0_1_img();
	this.instance_38.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(40));

	// Слой 2
	this.instance_39 = new lib.head1_img();
	this.instance_39.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_40 = new lib.body4_2_img();
	this.instance_40.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_43 = new lib.lokon_curl_rap();
	this.instance_43.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_44 = new lib.lokon_curl_rap();
	this.instance_44.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41},{t:this.instance_40},{t:this.instance_39}]}).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 16
	this.instance = new lib.prishedavka();
	this.instance.setTransform(113.7,-81.1,0.462,0.462,-60.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.instance_2 = new lib.balsam3();
	this.instance_2.setTransform(34.5,75.7,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.prish2();
	this.instance_6.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_7 = new lib.prish2();
	this.instance_7.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_8 = new lib.prish1();
	this.instance_8.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_10 = new lib.prish2();
	this.instance_10.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_11 = new lib.prish2();
	this.instance_11.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_12 = new lib.prish2();
	this.instance_12.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_13 = new lib.prish2();
	this.instance_13.setTransform(-53,-279.5,0.887,0.887);

	this.instance_14 = new lib.prish2();
	this.instance_14.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Слой 10
	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-150,-220,0.887,0.887);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-143.5,-220,0.887,0.887);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

	// Слой 6
	this.instance_29 = new lib.hero_eyebrows1_img();
	this.instance_29.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(1));

	// Слой 5
	this.instance_30 = new lib.hero_shadow0_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(1));

	// Слой 4
	this.instance_31 = new lib.hero_lips0_1_img();
	this.instance_31.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(1));

	// Слой 9
	this.instance_32 = new lib.hero_sin_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(1));

	// Слой 13
	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_34 = new lib.lokon_curl_rap();
	this.instance_34.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_35 = new lib.rapunzel_fringle3_img();
	this.instance_35.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_35},{t:this.instance_34},{t:this.instance_33}]}).wait(1));

	// Слой 3
	this.instance_36 = new lib.head0_1_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(1));

	// Слой 2
	this.instance_37 = new lib.head1_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_38 = new lib.body4_2_img();
	this.instance_38.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_42},{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_74 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(74).call(this.frame_74).wait(1));

	// Слой 16
	this.instance = new lib.prishedavka();
	this.instance.setTransform(-171.4,-211.4,0.462,0.462,47.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:77.9,x:-154.4,y:-231.8},8).to({scaleY:0.38,x:-142.4,y:-234.8},2).to({scaleY:0.46,x:-154.4,y:-231.8},3).to({x:-116.9,y:-265.8},13).to({scaleY:0.4,x:-107.9,y:-268.8},3).to({scaleY:0.46,x:-116.9,y:-265.8},3).to({rotation:17.2,x:-59.3,y:-174.1},11).to({scaleY:0.39,rotation:17.2,x:-57.3,y:-183.1},2).to({scaleY:0.46,x:-59.3,y:-174.1},3).to({rotation:-60.2,x:59.5,y:-217.1},10).to({scaleY:0.38,x:48.5,y:-223.6},3).to({scaleY:0.46,x:59.5,y:-217.1},3).to({x:113.7,y:-81.1},10).wait(1));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.instance_2 = new lib.balsam3();
	this.instance_2.setTransform(34.5,75.7,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(75));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(75));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(75));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(75));

	// Слой 11
	this.instance_6 = new lib.prish2();
	this.instance_6.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_7 = new lib.prish1();
	this.instance_7.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_8 = new lib.prish1();
	this.instance_8.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_10 = new lib.prish2();
	this.instance_10.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_11 = new lib.prish2();
	this.instance_11.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-53,-279.5,0.887,0.887);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-88.7,-245.8,0.887,0.887);

	this.instance_15 = new lib.prish2();
	this.instance_15.setTransform(-88.7,-245.8,0.887,0.887);

	this.instance_16 = new lib.prish2();
	this.instance_16.setTransform(-88.7,-245.8,0.887,0.887);

	this.instance_17 = new lib.prish2();
	this.instance_17.setTransform(-88.7,-245.8,0.887,0.887);

	this.instance_18 = new lib.prish2();
	this.instance_18.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11,p:{scaleX:0.887,scaleY:0.887,x:-125.7,y:-121.1}},{t:this.instance_10,p:{scaleX:0.616,scaleY:0.616,x:-132.8,y:-85.6}},{t:this.instance_9,p:{x:15.8,y:-116.2}},{t:this.instance_8,p:{scaleX:0.641,scaleY:0.641,x:27.3,y:-85.2}},{t:this.instance_7,p:{x:-40.1,y:-236.4}},{t:this.instance_6}]}).to({state:[{t:this.instance_15,p:{x:-88.7,y:-245.8}},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11,p:{scaleX:0.887,scaleY:0.887,x:-125.7,y:-121.1}},{t:this.instance_10,p:{scaleX:0.616,scaleY:0.616,x:-132.8,y:-85.6}},{t:this.instance_9,p:{x:15.8,y:-116.2}},{t:this.instance_8,p:{scaleX:0.641,scaleY:0.641,x:27.3,y:-85.2}},{t:this.instance_7,p:{x:-40.1,y:-236.4}},{t:this.instance_6}]},10).to({state:[{t:this.instance_16,p:{x:-88.7,y:-245.8}},{t:this.instance_15,p:{x:-53,y:-279.5}},{t:this.instance_12},{t:this.instance_11,p:{scaleX:0.887,scaleY:0.887,x:-125.7,y:-121.1}},{t:this.instance_10,p:{scaleX:0.616,scaleY:0.616,x:-132.8,y:-85.6}},{t:this.instance_9,p:{x:15.8,y:-116.2}},{t:this.instance_8,p:{scaleX:0.641,scaleY:0.641,x:27.3,y:-85.2}},{t:this.instance_7,p:{x:-40.1,y:-236.4}},{t:this.instance_6}]},19).to({state:[{t:this.instance_17,p:{x:-88.7,y:-245.8}},{t:this.instance_16,p:{x:-53,y:-279.5}},{t:this.instance_9,p:{x:0.7,y:-250.7}},{t:this.instance_15,p:{x:-125.7,y:-121.1}},{t:this.instance_11,p:{scaleX:0.616,scaleY:0.616,x:-132.8,y:-85.6}},{t:this.instance_8,p:{scaleX:0.887,scaleY:0.887,x:15.8,y:-116.2}},{t:this.instance_7,p:{x:27.3,y:-85.2}},{t:this.instance_10,p:{scaleX:0.641,scaleY:0.641,x:-40.1,y:-236.4}},{t:this.instance_6}]},16).to({state:[{t:this.instance_18},{t:this.instance_17,p:{x:-53,y:-279.5}},{t:this.instance_16,p:{x:0.7,y:-250.7}},{t:this.instance_15,p:{x:-125.7,y:-121.1}},{t:this.instance_11,p:{scaleX:0.616,scaleY:0.616,x:-132.8,y:-85.6}},{t:this.instance_8,p:{scaleX:0.887,scaleY:0.887,x:15.8,y:-116.2}},{t:this.instance_7,p:{x:27.3,y:-85.2}},{t:this.instance_10,p:{scaleX:0.641,scaleY:0.641,x:-40.1,y:-236.4}},{t:this.instance_6}]},16).wait(14));

	// Слой 10
	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-150,-220,0.887,0.887);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-143.5,-220,0.887,0.887);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_32 = new lib.eyebrows_v();
	this.instance_32.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19}]}).wait(75));

	// Слой 6
	this.instance_33 = new lib.hero_eyebrows1_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(75));

	// Слой 5
	this.instance_34 = new lib.hero_shadow0_img();
	this.instance_34.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(75));

	// Слой 4
	this.instance_35 = new lib.hero_lips0_1_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(75));

	// Слой 9
	this.instance_36 = new lib.hero_sin_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(75));

	// Слой 13
	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_38 = new lib.lokon_curl_rap();
	this.instance_38.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_39 = new lib.rapunzel_fringle3_img();
	this.instance_39.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_39},{t:this.instance_38},{t:this.instance_37}]}).wait(75));

	// Слой 3
	this.instance_40 = new lib.head0_1_img();
	this.instance_40.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_40).wait(75));

	// Слой 2
	this.instance_41 = new lib.head1_img();
	this.instance_41.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_42 = new lib.body4_2_img();
	this.instance_42.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_43 = new lib.lokon_curl_rap();
	this.instance_43.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_44 = new lib.lokon_curl_rap();
	this.instance_44.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_46 = new lib.lokon_curl_rap();
	this.instance_46.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_46},{t:this.instance_45},{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41}]}).wait(75));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 16
	this.instance = new lib.prishedavka();
	this.instance.setTransform(-171.4,-211.4,0.462,0.462,47.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.instance_2 = new lib.balsam3();
	this.instance_2.setTransform(34.5,75.7,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.prish2();
	this.instance_6.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_7 = new lib.prish1();
	this.instance_7.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_8 = new lib.prish1();
	this.instance_8.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_10 = new lib.prish2();
	this.instance_10.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_11 = new lib.prish2();
	this.instance_11.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-53,-279.5,0.887,0.887);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Слой 10
	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-150,-220,0.887,0.887);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-143.5,-220,0.887,0.887);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

	// Слой 6
	this.instance_29 = new lib.hero_eyebrows1_img();
	this.instance_29.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(1));

	// Слой 5
	this.instance_30 = new lib.hero_shadow0_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(1));

	// Слой 4
	this.instance_31 = new lib.hero_lips0_1_img();
	this.instance_31.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(1));

	// Слой 9
	this.instance_32 = new lib.hero_sin_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(1));

	// Слой 13
	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_34 = new lib.lokon_curl_rap();
	this.instance_34.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_35 = new lib.rapunzel_fringle3_img();
	this.instance_35.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_35},{t:this.instance_34},{t:this.instance_33}]}).wait(1));

	// Слой 3
	this.instance_36 = new lib.head0_1_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(1));

	// Слой 2
	this.instance_37 = new lib.head1_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_38 = new lib.body4_2_img();
	this.instance_38.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_42},{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_50 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(50).call(this.frame_50).wait(1));

	// Слой 16
	this.instance = new lib.prishedavka();
	this.instance.setTransform(-219.4,-19.9,0.462,0.462,42.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-177.4,y:-36.8},11).to({scaleY:0.44,x:-173.4,y:-41.5},2).to({scaleY:0.46,x:-177.4,y:-36.8},2).to({rotation:54.7,x:-179.4,y:-82.2},10).to({scaleY:0.42,x:-175.4,y:-86.9},2).to({scaleY:0.46,x:-179.4,y:-82.2},2).to({x:-150.4,y:-65.4},8).to({scaleY:0.39,x:-143.4,y:-70.6},2).to({scaleY:0.46,x:-150.4,y:-65.4},2).to({rotation:47.7,x:-171.4,y:-211.4},9).wait(1));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.instance_2 = new lib.balsam3();
	this.instance_2.setTransform(34.5,75.7,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(51));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(51));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(51));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(51));

	// Слой 11
	this.instance_6 = new lib.prish1();
	this.instance_6.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_7 = new lib.prish1();
	this.instance_7.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_8 = new lib.prish1();
	this.instance_8.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_10 = new lib.prish1();
	this.instance_10.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_11 = new lib.prish1();
	this.instance_11.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-53,-279.5,0.887,0.887);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-88.7,-245.8,0.887,0.887);

	this.instance_15 = new lib.prish2();
	this.instance_15.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_16 = new lib.prish2();
	this.instance_16.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_17 = new lib.prish2();
	this.instance_17.setTransform(-125.7,-121.1,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13,p:{x:-53,y:-279.5}},{t:this.instance_12,p:{x:0.7,y:-250.7}},{t:this.instance_11,p:{x:-125.7,y:-121.1}},{t:this.instance_10,p:{scaleX:0.616,scaleY:0.616,x:-132.8,y:-85.6}},{t:this.instance_9,p:{x:15.8,y:-116.2}},{t:this.instance_8,p:{scaleX:0.641,scaleY:0.641,x:27.3,y:-85.2}},{t:this.instance_7,p:{x:-40.1,y:-236.4}},{t:this.instance_6,p:{scaleX:0.616,scaleY:0.616,x:-97.4,y:-102.5}}]}).to({state:[{t:this.instance_13,p:{x:-88.7,y:-245.8}},{t:this.instance_12,p:{x:-53,y:-279.5}},{t:this.instance_11,p:{x:0.7,y:-250.7}},{t:this.instance_10,p:{scaleX:0.887,scaleY:0.887,x:-125.7,y:-121.1}},{t:this.instance_15,p:{x:-132.8,y:-85.6}},{t:this.instance_9,p:{x:15.8,y:-116.2}},{t:this.instance_8,p:{scaleX:0.641,scaleY:0.641,x:27.3,y:-85.2}},{t:this.instance_7,p:{x:-40.1,y:-236.4}},{t:this.instance_6,p:{scaleX:0.616,scaleY:0.616,x:-97.4,y:-102.5}}]},13).to({state:[{t:this.instance_12,p:{x:-88.7,y:-245.8}},{t:this.instance_11,p:{x:-53,y:-279.5}},{t:this.instance_10,p:{scaleX:0.887,scaleY:0.887,x:0.7,y:-250.7}},{t:this.instance_16,p:{scaleX:0.887,scaleY:0.887,x:-125.7,y:-121.1}},{t:this.instance_15,p:{x:-132.8,y:-85.6}},{t:this.instance_9,p:{x:15.8,y:-116.2}},{t:this.instance_8,p:{scaleX:0.641,scaleY:0.641,x:27.3,y:-85.2}},{t:this.instance_7,p:{x:-40.1,y:-236.4}},{t:this.instance_6,p:{scaleX:0.616,scaleY:0.616,x:-97.4,y:-102.5}}]},14).to({state:[{t:this.instance_11,p:{x:-88.7,y:-245.8}},{t:this.instance_10,p:{scaleX:0.887,scaleY:0.887,x:-53,y:-279.5}},{t:this.instance_9,p:{x:0.7,y:-250.7}},{t:this.instance_17},{t:this.instance_16,p:{scaleX:0.616,scaleY:0.616,x:-132.8,y:-85.6}},{t:this.instance_8,p:{scaleX:0.887,scaleY:0.887,x:15.8,y:-116.2}},{t:this.instance_7,p:{x:27.3,y:-85.2}},{t:this.instance_6,p:{scaleX:0.641,scaleY:0.641,x:-40.1,y:-236.4}},{t:this.instance_15,p:{x:-97.4,y:-102.5}}]},12).wait(12));

	// Слой 10
	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-150,-220,0.887,0.887);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-143.5,-220,0.887,0.887);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(51));

	// Слой 6
	this.instance_32 = new lib.hero_eyebrows1_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(51));

	// Слой 5
	this.instance_33 = new lib.hero_shadow0_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(51));

	// Слой 4
	this.instance_34 = new lib.hero_lips0_1_img();
	this.instance_34.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(51));

	// Слой 9
	this.instance_35 = new lib.hero_sin_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(51));

	// Слой 13
	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_38 = new lib.rapunzel_fringle3_img();
	this.instance_38.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_38},{t:this.instance_37},{t:this.instance_36}]}).wait(51));

	// Слой 3
	this.instance_39 = new lib.head0_1_img();
	this.instance_39.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(51));

	// Слой 2
	this.instance_40 = new lib.head1_img();
	this.instance_40.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_41 = new lib.body4_2_img();
	this.instance_41.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_43 = new lib.lokon_curl_rap();
	this.instance_43.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_44 = new lib.lokon_curl_rap();
	this.instance_44.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_45},{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41},{t:this.instance_40}]}).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 16
	this.instance = new lib.prishedavka();
	this.instance.setTransform(-219.4,-19.9,0.462,0.462,42.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.instance_2 = new lib.balsam3();
	this.instance_2.setTransform(34.5,75.7,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.prish1();
	this.instance_6.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_7 = new lib.prish1();
	this.instance_7.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_8 = new lib.prish1();
	this.instance_8.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_10 = new lib.prish1();
	this.instance_10.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_11 = new lib.prish1();
	this.instance_11.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-53,-279.5,0.887,0.887);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Слой 10
	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-150,-220,0.887,0.887);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-143.5,-220,0.887,0.887);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

	// Слой 6
	this.instance_29 = new lib.hero_eyebrows1_img();
	this.instance_29.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(1));

	// Слой 5
	this.instance_30 = new lib.hero_shadow0_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(1));

	// Слой 4
	this.instance_31 = new lib.hero_lips0_1_img();
	this.instance_31.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(1));

	// Слой 9
	this.instance_32 = new lib.hero_sin_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(1));

	// Слой 13
	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_34 = new lib.lokon_curl_rap();
	this.instance_34.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_35 = new lib.rapunzel_fringle3_img();
	this.instance_35.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_35},{t:this.instance_34},{t:this.instance_33}]}).wait(1));

	// Слой 3
	this.instance_36 = new lib.head0_1_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(1));

	// Слой 2
	this.instance_37 = new lib.head1_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_38 = new lib.body4_2_img();
	this.instance_38.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_42},{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 16
	this.instance = new lib.prishedavka();
	this.instance.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:42.9,x:-219.4,y:-19.9},9).wait(1));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.instance_2 = new lib.balsam3();
	this.instance_2.setTransform(34.5,75.7,0.575,0.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 11
	this.instance_6 = new lib.prish1();
	this.instance_6.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_7 = new lib.prish1();
	this.instance_7.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_8 = new lib.prish1();
	this.instance_8.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_10 = new lib.prish1();
	this.instance_10.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_11 = new lib.prish1();
	this.instance_11.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-53,-279.5,0.887,0.887);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 10
	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-150,-220,0.887,0.887);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-143.5,-220,0.887,0.887);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(10));

	// Слой 6
	this.instance_29 = new lib.hero_eyebrows1_img();
	this.instance_29.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(10));

	// Слой 5
	this.instance_30 = new lib.hero_shadow0_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(10));

	// Слой 4
	this.instance_31 = new lib.hero_lips0_1_img();
	this.instance_31.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(10));

	// Слой 9
	this.instance_32 = new lib.hero_sin_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(10));

	// Слой 13
	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_34 = new lib.lokon_curl_rap();
	this.instance_34.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_35 = new lib.rapunzel_fringle3_img();
	this.instance_35.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_35},{t:this.instance_34},{t:this.instance_33}]}).wait(10));

	// Слой 3
	this.instance_36 = new lib.head0_1_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(10));

	// Слой 2
	this.instance_37 = new lib.head1_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_38 = new lib.body4_2_img();
	this.instance_38.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_42},{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 15
	this.instance = new lib.balsam1();
	this.instance.setTransform(101.4,56.6);

	this.instance_1 = new lib.balsam3();
	this.instance_1.setTransform(34.5,75.7,0.575,0.575);

	this.instance_2 = new lib.prishedavka();
	this.instance_2.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.prish1();
	this.instance_6.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_7 = new lib.prish1();
	this.instance_7.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_8 = new lib.prish1();
	this.instance_8.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_10 = new lib.prish1();
	this.instance_10.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_11 = new lib.prish1();
	this.instance_11.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-53,-279.5,0.887,0.887);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Слой 10
	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(-150,-220,0.887,0.887);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-143.5,-220,0.887,0.887);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

	// Слой 6
	this.instance_29 = new lib.hero_eyebrows1_img();
	this.instance_29.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(1));

	// Слой 5
	this.instance_30 = new lib.hero_shadow0_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(1));

	// Слой 4
	this.instance_31 = new lib.hero_lips0_1_img();
	this.instance_31.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(1));

	// Слой 9
	this.instance_32 = new lib.hero_sin_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(1));

	// Слой 13
	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_34 = new lib.lokon_curl_rap();
	this.instance_34.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_35 = new lib.rapunzel_fringle3_img();
	this.instance_35.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_35},{t:this.instance_34},{t:this.instance_33}]}).wait(1));

	// Слой 3
	this.instance_36 = new lib.head0_1_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(1));

	// Слой 2
	this.instance_37 = new lib.head1_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_38 = new lib.body4_2_img();
	this.instance_38.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_42},{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// Слой 17
	this.instance = new lib.polotenca_2();
	this.instance.setTransform(194.9,-156.5,0.579,0.579,-82.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-50.1,y:-260},17).to({x:-34.3,y:-266.4},6).to({x:-59.3,y:-270.4},6).to({x:-54.5,y:-156.6},10).to({x:-73.5,y:-152.7},6).to({x:-28.7,y:-158.7},5).to({rotation:-66,x:57.3,y:-99.1},10).to({x:39.1,y:-107.4},5).to({x:65.1,y:-99.1},5).to({rotation:-96.2,x:-121.4,y:-112.5},10).to({x:-152.4,y:-104.5},4).to({x:-108.4,y:-111.2},5).to({rotation:-64,x:227.4,y:33.8,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 16
	this.instance_1 = new lib.bubblescopy();
	this.instance_1.setTransform(-135.6,-103.9,1.5,1.5,-94.3,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},87).wait(13));

	// Слой 19
	this.instance_2 = new lib.bubblescopy();
	this.instance_2.setTransform(-52.2,-149.9,1.5,1.5,1.2,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},46).wait(54));

	// Слой 20
	this.instance_3 = new lib.bubblescopy();
	this.instance_3.setTransform(36.2,-109.8,1.5,1.5,80.5,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:true},63).wait(37));

	// Слой 21
	this.instance_4 = new lib.bubblescopy();
	this.instance_4.setTransform(-12.1,-263.8,1.5,1.5,24,0,0,-4,4.2);

	this.instance_5 = new lib.bubblescopy();
	this.instance_5.setTransform(-87.6,-277.9,1.5,1.5,-14.7,0,0,-4,4.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).to({state:[]},23).wait(77));

	// Слой 15
	this.instance_6 = new lib.balsam1();
	this.instance_6.setTransform(101.4,56.6);

	this.instance_7 = new lib.balsam3();
	this.instance_7.setTransform(34.5,75.7,0.575,0.575);

	this.instance_8 = new lib.prishedavka();
	this.instance_8.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(100));

	// Слой 14
	this.instance_9 = new lib.table_img();
	this.instance_9.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(100));

	// Слой 8
	this.instance_10 = new lib.hero_eyelashes1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(100));

	// Слой 7
	this.instance_11 = new lib.eyes_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(100));

	// Слой 11
	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_15 = new lib.prish1();
	this.instance_15.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_16 = new lib.prish1();
	this.instance_16.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_17 = new lib.prish1();
	this.instance_17.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_18 = new lib.prish1();
	this.instance_18.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_19 = new lib.prish1();
	this.instance_19.setTransform(-53,-279.5,0.887,0.887);

	this.instance_20 = new lib.prish1();
	this.instance_20.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(100));

	// Слой 10
	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-150,-220,0.887,0.887);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-143.5,-220,0.887,0.887);

	this.instance_32 = new lib.eyebrows_v();
	this.instance_32.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_33 = new lib.eyebrows_v();
	this.instance_33.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_34 = new lib.eyebrows_v();
	this.instance_34.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21}]}).wait(100));

	// Слой 6
	this.instance_35 = new lib.hero_eyebrows1_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(100));

	// Слой 5
	this.instance_36 = new lib.hero_shadow0_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(100));

	// Слой 4
	this.instance_37 = new lib.hero_lips0_1_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(100));

	// Слой 9
	this.instance_38 = new lib.hero_sin_img();
	this.instance_38.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(100));

	// Слой 13
	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_41 = new lib.rapunzel_fringle3_img();
	this.instance_41.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_41},{t:this.instance_40},{t:this.instance_39}]}).wait(100));

	// Слой 3
	this.instance_42 = new lib.head0_1_img();
	this.instance_42.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_42).wait(100));

	// Слой 2
	this.instance_43 = new lib.head1_img();
	this.instance_43.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_44 = new lib.body4_2_img();
	this.instance_44.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_46 = new lib.lokon_curl_rap();
	this.instance_46.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_47 = new lib.lokon_curl_rap();
	this.instance_47.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_48 = new lib.lokon_curl_rap();
	this.instance_48.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_48},{t:this.instance_47},{t:this.instance_46},{t:this.instance_45},{t:this.instance_44},{t:this.instance_43}]}).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-409.8,814.7,735.1), new cjs.Rectangle(-437.5,-409.8,800,735.1)];


(lib.uhod_za_licom_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 17
	this.instance = new lib.polotenca_2();
	this.instance.setTransform(194.9,-156.5,0.579,0.579,-82.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 16
	this.instance_1 = new lib.bubblescopy();
	this.instance_1.setTransform(-135.6,-103.9,1.5,1.5,-94.3,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 19
	this.instance_2 = new lib.bubblescopy();
	this.instance_2.setTransform(-52.2,-149.9,1.5,1.5,1.2,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 20
	this.instance_3 = new lib.bubblescopy();
	this.instance_3.setTransform(36.2,-109.8,1.5,1.5,80.5,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 21
	this.instance_4 = new lib.bubblescopy();
	this.instance_4.setTransform(-12.1,-263.8,1.5,1.5,24,0,0,-4,4.2);

	this.instance_5 = new lib.bubblescopy();
	this.instance_5.setTransform(-87.6,-277.9,1.5,1.5,-14.7,0,0,-4,4.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 15
	this.instance_6 = new lib.balsam1();
	this.instance_6.setTransform(101.4,56.6);

	this.instance_7 = new lib.balsam3();
	this.instance_7.setTransform(34.5,75.7,0.575,0.575);

	this.instance_8 = new lib.prishedavka();
	this.instance_8.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Слой 14
	this.instance_9 = new lib.table_img();
	this.instance_9.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 8
	this.instance_10 = new lib.hero_eyelashes1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 7
	this.instance_11 = new lib.eyes_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 11
	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_15 = new lib.prish1();
	this.instance_15.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_16 = new lib.prish1();
	this.instance_16.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_17 = new lib.prish1();
	this.instance_17.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_18 = new lib.prish1();
	this.instance_18.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_19 = new lib.prish1();
	this.instance_19.setTransform(-53,-279.5,0.887,0.887);

	this.instance_20 = new lib.prish1();
	this.instance_20.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(1));

	// Слой 10
	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-150,-220,0.887,0.887);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-143.5,-220,0.887,0.887);

	this.instance_32 = new lib.eyebrows_v();
	this.instance_32.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_33 = new lib.eyebrows_v();
	this.instance_33.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_34 = new lib.eyebrows_v();
	this.instance_34.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21}]}).wait(1));

	// Слой 6
	this.instance_35 = new lib.hero_eyebrows1_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(1));

	// Слой 5
	this.instance_36 = new lib.hero_shadow0_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(1));

	// Слой 4
	this.instance_37 = new lib.hero_lips0_1_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(1));

	// Слой 9
	this.instance_38 = new lib.hero_sin_img();
	this.instance_38.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(1));

	// Слой 13
	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_41 = new lib.rapunzel_fringle3_img();
	this.instance_41.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_41},{t:this.instance_40},{t:this.instance_39}]}).wait(1));

	// Слой 3
	this.instance_42 = new lib.head0_1_img();
	this.instance_42.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_42).wait(1));

	// Слой 2
	this.instance_43 = new lib.head1_img();
	this.instance_43.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_44 = new lib.body4_2_img();
	this.instance_44.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_46 = new lib.lokon_curl_rap();
	this.instance_46.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_47 = new lib.lokon_curl_rap();
	this.instance_47.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_48 = new lib.lokon_curl_rap();
	this.instance_48.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_48},{t:this.instance_47},{t:this.instance_46},{t:this.instance_45},{t:this.instance_44},{t:this.instance_43}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 17
	this.instance = new lib.polotenca_2();
	this.instance.setTransform(237.6,19,0.579,0.579);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-82.4,x:194.9,y:-156.5},9).wait(1));

	// Слой 16
	this.instance_1 = new lib.bubblescopy();
	this.instance_1.setTransform(-135.6,-103.9,1.5,1.5,-94.3,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 19
	this.instance_2 = new lib.bubblescopy();
	this.instance_2.setTransform(-52.2,-149.9,1.5,1.5,1.2,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 20
	this.instance_3 = new lib.bubblescopy();
	this.instance_3.setTransform(36.2,-109.8,1.5,1.5,80.5,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 21
	this.instance_4 = new lib.bubblescopy();
	this.instance_4.setTransform(-12.1,-263.8,1.5,1.5,24,0,0,-4,4.2);

	this.instance_5 = new lib.bubblescopy();
	this.instance_5.setTransform(-87.6,-277.9,1.5,1.5,-14.7,0,0,-4,4.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 15
	this.instance_6 = new lib.balsam1();
	this.instance_6.setTransform(101.4,56.6);

	this.instance_7 = new lib.balsam3();
	this.instance_7.setTransform(34.5,75.7,0.575,0.575);

	this.instance_8 = new lib.prishedavka();
	this.instance_8.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 14
	this.instance_9 = new lib.table_img();
	this.instance_9.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 8
	this.instance_10 = new lib.hero_eyelashes1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 7
	this.instance_11 = new lib.eyes_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 11
	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_15 = new lib.prish1();
	this.instance_15.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_16 = new lib.prish1();
	this.instance_16.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_17 = new lib.prish1();
	this.instance_17.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_18 = new lib.prish1();
	this.instance_18.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_19 = new lib.prish1();
	this.instance_19.setTransform(-53,-279.5,0.887,0.887);

	this.instance_20 = new lib.prish1();
	this.instance_20.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(10));

	// Слой 10
	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-150,-220,0.887,0.887);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-143.5,-220,0.887,0.887);

	this.instance_32 = new lib.eyebrows_v();
	this.instance_32.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_33 = new lib.eyebrows_v();
	this.instance_33.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_34 = new lib.eyebrows_v();
	this.instance_34.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21}]}).wait(10));

	// Слой 6
	this.instance_35 = new lib.hero_eyebrows1_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(10));

	// Слой 5
	this.instance_36 = new lib.hero_shadow0_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(10));

	// Слой 4
	this.instance_37 = new lib.hero_lips0_1_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(10));

	// Слой 9
	this.instance_38 = new lib.hero_sin_img();
	this.instance_38.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(10));

	// Слой 13
	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_41 = new lib.rapunzel_fringle3_img();
	this.instance_41.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_41},{t:this.instance_40},{t:this.instance_39}]}).wait(10));

	// Слой 3
	this.instance_42 = new lib.head0_1_img();
	this.instance_42.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_42).wait(10));

	// Слой 2
	this.instance_43 = new lib.head1_img();
	this.instance_43.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_44 = new lib.body4_2_img();
	this.instance_44.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_46 = new lib.lokon_curl_rap();
	this.instance_46.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_47 = new lib.lokon_curl_rap();
	this.instance_47.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_48 = new lib.lokon_curl_rap();
	this.instance_48.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_48},{t:this.instance_47},{t:this.instance_46},{t:this.instance_45},{t:this.instance_44},{t:this.instance_43}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-409.8,800.8,735.1), rect=new cjs.Rectangle(-437.5,-409.8,800,735.1), rect, rect, rect];


(lib.uhod_za_licom_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 16
	this.instance = new lib.bubblescopy();
	this.instance.setTransform(-135.6,-103.9,1.5,1.5,-94.3,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 19
	this.instance_1 = new lib.bubblescopy();
	this.instance_1.setTransform(-52.2,-149.9,1.5,1.5,1.2,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 20
	this.instance_2 = new lib.bubblescopy();
	this.instance_2.setTransform(36.2,-109.8,1.5,1.5,80.5,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 21
	this.instance_3 = new lib.bubblescopy();
	this.instance_3.setTransform(-12.1,-263.8,1.5,1.5,24,0,0,-4,4.2);

	this.instance_4 = new lib.bubblescopy();
	this.instance_4.setTransform(-87.6,-277.9,1.5,1.5,-14.7,0,0,-4,4.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 15
	this.instance_5 = new lib.polotenca_1();
	this.instance_5.setTransform(207.5,94.2);

	this.instance_6 = new lib.balsam1();
	this.instance_6.setTransform(101.4,56.6);

	this.instance_7 = new lib.balsam3();
	this.instance_7.setTransform(34.5,75.7,0.575,0.575);

	this.instance_8 = new lib.prishedavka();
	this.instance_8.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// Слой 14
	this.instance_9 = new lib.table_img();
	this.instance_9.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 8
	this.instance_10 = new lib.hero_eyelashes1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 7
	this.instance_11 = new lib.eyes_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 11
	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_15 = new lib.prish1();
	this.instance_15.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_16 = new lib.prish1();
	this.instance_16.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_17 = new lib.prish1();
	this.instance_17.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_18 = new lib.prish1();
	this.instance_18.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_19 = new lib.prish1();
	this.instance_19.setTransform(-53,-279.5,0.887,0.887);

	this.instance_20 = new lib.prish1();
	this.instance_20.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(1));

	// Слой 10
	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-150,-220,0.887,0.887);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-143.5,-220,0.887,0.887);

	this.instance_32 = new lib.eyebrows_v();
	this.instance_32.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_33 = new lib.eyebrows_v();
	this.instance_33.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_34 = new lib.eyebrows_v();
	this.instance_34.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21}]}).wait(1));

	// Слой 6
	this.instance_35 = new lib.hero_eyebrows1_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(1));

	// Слой 5
	this.instance_36 = new lib.hero_shadow0_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(1));

	// Слой 4
	this.instance_37 = new lib.hero_lips0_1_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(1));

	// Слой 9
	this.instance_38 = new lib.hero_sin_img();
	this.instance_38.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(1));

	// Слой 13
	this.instance_39 = new lib.lokon_curl_rap();
	this.instance_39.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_41 = new lib.rapunzel_fringle3_img();
	this.instance_41.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_41},{t:this.instance_40},{t:this.instance_39}]}).wait(1));

	// Слой 3
	this.instance_42 = new lib.head0_1_img();
	this.instance_42.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_42).wait(1));

	// Слой 2
	this.instance_43 = new lib.head1_img();
	this.instance_43.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_44 = new lib.body4_2_img();
	this.instance_44.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_46 = new lib.lokon_curl_rap();
	this.instance_46.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_47 = new lib.lokon_curl_rap();
	this.instance_47.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_48 = new lib.lokon_curl_rap();
	this.instance_48.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_48},{t:this.instance_47},{t:this.instance_46},{t:this.instance_45},{t:this.instance_44},{t:this.instance_43}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 17
	this.instance = new lib.milo();
	this.instance.setTransform(-213.6,-49.7,0.583,0.583,51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 16
	this.instance_1 = new lib.gubka();
	this.instance_1.setTransform(-159.4,-71.8,0.597,0.597);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 15
	this.instance_2 = new lib.polotenca_1();
	this.instance_2.setTransform(207.5,94.2);

	this.instance_3 = new lib.balsam1();
	this.instance_3.setTransform(101.4,56.6);

	this.instance_4 = new lib.balsam3();
	this.instance_4.setTransform(34.5,75.7,0.575,0.575);

	this.instance_5 = new lib.prishedavka();
	this.instance_5.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 8
	this.instance_7 = new lib.hero_eyelashes1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 7
	this.instance_8 = new lib.eyes_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 11
	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_10 = new lib.prish1();
	this.instance_10.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_11 = new lib.prish1();
	this.instance_11.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_15 = new lib.prish1();
	this.instance_15.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_16 = new lib.prish1();
	this.instance_16.setTransform(-53,-279.5,0.887,0.887);

	this.instance_17 = new lib.prish1();
	this.instance_17.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 10
	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-150,-220,0.887,0.887);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-143.5,-220,0.887,0.887);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(1));

	// Слой 6
	this.instance_32 = new lib.hero_eyebrows1_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(1));

	// Слой 5
	this.instance_33 = new lib.hero_shadow0_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(1));

	// Слой 4
	this.instance_34 = new lib.hero_lips0_1_img();
	this.instance_34.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(1));

	// Слой 9
	this.instance_35 = new lib.hero_sin_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(1));

	// Слой 13
	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_38 = new lib.rapunzel_fringle3_img();
	this.instance_38.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_38},{t:this.instance_37},{t:this.instance_36}]}).wait(1));

	// Слой 3
	this.instance_39 = new lib.head0_1_img();
	this.instance_39.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(1));

	// Слой 2
	this.instance_40 = new lib.head1_img();
	this.instance_40.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_41 = new lib.body4_2_img();
	this.instance_41.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_43 = new lib.lokon_curl_rap();
	this.instance_43.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_44 = new lib.lokon_curl_rap();
	this.instance_44.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_45},{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41},{t:this.instance_40}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 17
	this.instance = new lib.milo();
	this.instance.setTransform(-260,100.2,0.583,0.583);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:51.5,x:-213.6,y:-49.7},9).wait(1));

	// Слой 16
	this.instance_1 = new lib.gubka();
	this.instance_1.setTransform(-188.2,84.2,0.597,0.597);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-159.4,y:-71.8},9).wait(1));

	// Слой 15
	this.instance_2 = new lib.polotenca_1();
	this.instance_2.setTransform(207.5,94.2);

	this.instance_3 = new lib.balsam1();
	this.instance_3.setTransform(101.4,56.6);

	this.instance_4 = new lib.balsam3();
	this.instance_4.setTransform(34.5,75.7,0.575,0.575);

	this.instance_5 = new lib.prishedavka();
	this.instance_5.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 8
	this.instance_7 = new lib.hero_eyelashes1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 7
	this.instance_8 = new lib.eyes_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 11
	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_10 = new lib.prish1();
	this.instance_10.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_11 = new lib.prish1();
	this.instance_11.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_15 = new lib.prish1();
	this.instance_15.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_16 = new lib.prish1();
	this.instance_16.setTransform(-53,-279.5,0.887,0.887);

	this.instance_17 = new lib.prish1();
	this.instance_17.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 10
	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-150,-220,0.887,0.887);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-143.5,-220,0.887,0.887);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(10));

	// Слой 6
	this.instance_32 = new lib.hero_eyebrows1_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(10));

	// Слой 5
	this.instance_33 = new lib.hero_shadow0_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(10));

	// Слой 4
	this.instance_34 = new lib.hero_lips0_1_img();
	this.instance_34.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(10));

	// Слой 9
	this.instance_35 = new lib.hero_sin_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(10));

	// Слой 13
	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_38 = new lib.rapunzel_fringle3_img();
	this.instance_38.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_38},{t:this.instance_37},{t:this.instance_36}]}).wait(10));

	// Слой 3
	this.instance_39 = new lib.head0_1_img();
	this.instance_39.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(10));

	// Слой 2
	this.instance_40 = new lib.head1_img();
	this.instance_40.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_41 = new lib.body4_2_img();
	this.instance_41.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_43 = new lib.lokon_curl_rap();
	this.instance_43.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_44 = new lib.lokon_curl_rap();
	this.instance_44.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_45},{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41},{t:this.instance_40}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 15
	this.instance = new lib.milo();
	this.instance.setTransform(-260,100.2,0.583,0.583);

	this.instance_1 = new lib.gubka();
	this.instance_1.setTransform(-188.2,84.2,0.597,0.597);

	this.instance_2 = new lib.polotenca_1();
	this.instance_2.setTransform(207.5,94.2);

	this.instance_3 = new lib.balsam1();
	this.instance_3.setTransform(101.4,56.6);

	this.instance_4 = new lib.balsam3();
	this.instance_4.setTransform(34.5,75.7,0.575,0.575);

	this.instance_5 = new lib.prishedavka();
	this.instance_5.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 8
	this.instance_7 = new lib.hero_eyelashes1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 7
	this.instance_8 = new lib.eyes_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 11
	this.instance_9 = new lib.prish1();
	this.instance_9.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_10 = new lib.prish1();
	this.instance_10.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_11 = new lib.prish1();
	this.instance_11.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_15 = new lib.prish1();
	this.instance_15.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_16 = new lib.prish1();
	this.instance_16.setTransform(-53,-279.5,0.887,0.887);

	this.instance_17 = new lib.prish1();
	this.instance_17.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 10
	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-150,-220,0.887,0.887);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-143.5,-220,0.887,0.887);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(1));

	// Слой 6
	this.instance_32 = new lib.hero_eyebrows1_img();
	this.instance_32.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(1));

	// Слой 5
	this.instance_33 = new lib.hero_shadow0_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(1));

	// Слой 4
	this.instance_34 = new lib.hero_lips0_1_img();
	this.instance_34.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(1));

	// Слой 9
	this.instance_35 = new lib.hero_sin_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(1));

	// Слой 13
	this.instance_36 = new lib.lokon_curl_rap();
	this.instance_36.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_38 = new lib.rapunzel_fringle3_img();
	this.instance_38.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_38},{t:this.instance_37},{t:this.instance_36}]}).wait(1));

	// Слой 3
	this.instance_39 = new lib.head0_1_img();
	this.instance_39.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(1));

	// Слой 2
	this.instance_40 = new lib.head1_img();
	this.instance_40.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_41 = new lib.body4_2_img();
	this.instance_41.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_42 = new lib.lokon_curl_rap();
	this.instance_42.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_43 = new lib.lokon_curl_rap();
	this.instance_43.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_44 = new lib.lokon_curl_rap();
	this.instance_44.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_45},{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41},{t:this.instance_40}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else if (lang_str == "tr")
		{
			this.body_mc.gotoAndStop("tr");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-295,-295,590,590);
p.frameBounds = [rect];


(lib.title_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-19.5,200,40);
p.frameBounds = [rect];


(lib.title_filter_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_3_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_2_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.5,240,40);
p.frameBounds = [rect];


(lib.title_filter_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_1_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_0_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.tights_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.4,0.4,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.subject_24_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_44();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_45();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_23_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_42();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_43();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_19_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_35();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_36();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_18_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_33();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_34();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_16_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_30();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_31();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_15_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_28();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_29();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_14_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_26();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_27();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_12_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_22();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_23();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_10_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_18();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_19();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_9_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_16();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_17();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_14();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_15();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_12();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_13();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_10();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_11();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_8();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_9();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_6();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_7();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_1();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_2();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.shoes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0.1,0.4,0.4,0,0,0,-0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.shadows_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.semicircular_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(28,-62,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-100,40,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-70,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.semicircular_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.round_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(-20,-80);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-20,80);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-80,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.round_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.prish3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.prish2();
	this.instance.setTransform(-44.8,81.7,0.616,0.616);

	this.instance_1 = new lib.prish2();
	this.instance_1.setTransform(12.4,-52.2,0.641,0.641);

	this.instance_2 = new lib.prish2();
	this.instance_2.setTransform(79.8,99,0.641,0.641);

	this.instance_3 = new lib.prish2();
	this.instance_3.setTransform(68.3,68,0.887,0.887);

	this.instance_4 = new lib.prish2();
	this.instance_4.setTransform(-80.3,98.6,0.616,0.616);

	this.instance_5 = new lib.prish2();
	this.instance_5.setTransform(-73.2,63.1,0.887,0.887);

	this.instance_6 = new lib.prish2();
	this.instance_6.setTransform(53.3,-66.5,0.887,0.887);

	this.instance_7 = new lib.prish2();
	this.instance_7.setTransform(-0.4,-95.3,0.887,0.887);

	this.instance_8 = new lib.prish2();
	this.instance_8.setTransform(-36.1,-61.6,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91.4,-108.6,182.8,217.3);
p.frameBounds = [rect];


(lib.pricheska43 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_21 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(21).call(this.frame_21).wait(1));

	// Слой 10
	this.instance = new lib.rapunzel_hairstyle55();
	this.instance.setTransform(-151.5,-379,0.608,0.608,0,0,0,4,7);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:-156.5,y:-372,alpha:1},8).wait(14));

	// Слой 9
	this.instance_1 = new lib.rapunzel_hairstyle55();
	this.instance_1.setTransform(34.6,-381,0.673,0.673,0,0,180,4,7);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(12).to({_off:false},0).to({scaleX:1,scaleY:1,x:45.5,y:-372,alpha:1},9).wait(1));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(22));

	// Слой 2
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(22));

	// Слой 5
	this.instance_4 = new lib.rapunzel_hairstyle44();
	this.instance_4.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(22));

	// Слой 8
	this.instance_5 = new lib.curly_locon4();
	this.instance_5.setTransform(-181.4,-255.1,1,1,0,0,180,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(22));

	// Слой 4
	this.instance_6 = new lib.curly_locon4();
	this.instance_6.setTransform(84.5,-255.1,1,1,0,0,0,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(22));

	// Слой 3
	this.instance_7 = new lib.rapunzel_fringle5();
	this.instance_7.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(22));

	// Слой 7
	this.instance_8 = new lib.head1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_9 = new lib.body4_2_img();
	this.instance_9.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(22));

	// Слой 6
	this.instance_10 = new lib.curly_locon3();
	this.instance_10.setTransform(-145.6,-332.4,1.386,1.564,6.5,0,0,2.6,-215.4);

	this.instance_11 = new lib.curly_locon3();
	this.instance_11.setTransform(-124.1,-329.4,1.386,1.483,0.9,0,0,2.8,-215.7);

	this.instance_12 = new lib.curly_locon3();
	this.instance_12.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_13 = new lib.curly_locon3();
	this.instance_13.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(22));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,676.3);
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-437.5,-423.3,800,677.8), new cjs.Rectangle(-437.5,-425.3,800,679.7), new cjs.Rectangle(-437.5,-427.4,800,681.9), new cjs.Rectangle(-437.5,-429.4,800,683.8), rect=new cjs.Rectangle(-437.5,-431.5,800,685.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska42 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 14
	this.instance = new lib.table_img();
	this.instance.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.rapunzel_hairstyle44();
	this.instance_1.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 5
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.curly_locon4();
	this.instance_3.setTransform(-181.4,-255.1,1,1,0,0,180,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.curly_locon4();
	this.instance_4.setTransform(84.5,-255.1,1,1,0,0,0,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 3
	this.instance_5 = new lib.rapunzel_fringle5();
	this.instance_5.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 7
	this.instance_6 = new lib.head1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_7 = new lib.body4_2_img();
	this.instance_7.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Слой 6
	this.instance_8 = new lib.curly_locon3();
	this.instance_8.setTransform(-145.6,-332.4,1.386,1.564,6.5,0,0,2.6,-215.4);

	this.instance_9 = new lib.curly_locon3();
	this.instance_9.setTransform(-124.1,-329.4,1.386,1.483,0.9,0,0,2.8,-215.7);

	this.instance_10 = new lib.curly_locon3();
	this.instance_10.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_11 = new lib.curly_locon3();
	this.instance_11.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,676.3);
p.frameBounds = [rect];


(lib.pricheska41 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 10
	this.instance = new lib.ployka();
	this.instance.setTransform(-333.6,-49.8,0.781,0.781,0,32.7,-147.3,-0.2,-0.1);

	this.instance_1 = new lib.ployka2();
	this.instance_1.setTransform(-324.5,50.1,0.781,0.781,0,101.9,-78.1,-0.2,-0.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,skewX:101.9,skewY:-78.1,x:-324.5,y:50.1},5).wait(11).to({_off:false,x:-290.5,y:-172.8},1).to({skewX:42.2,skewY:-137.8,x:-384.6,y:-150.8,alpha:0.012},11).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},5).to({x:-290.5,y:-172.8},11).to({_off:true},1).wait(13));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(30));

	// Слой 2
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(30));

	// Слой 5
	this.instance_4 = new lib.rapunzel_hairstyle44();
	this.instance_4.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(30));

	// Слой 8
	this.instance_5 = new lib.curly_locon4();
	this.instance_5.setTransform(-181.4,-255.1,1,0.372,0,0,180,-14,-138.1);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(17).to({_off:false},0).to({scaleY:1},6).wait(7));

	// Слой 15
	this.instance_6 = new lib.lokon_straight3();
	this.instance_6.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(4).to({regX:9.9,scaleY:0.81,x:-181.3},1).to({scaleY:0.3},11).to({_off:true},1).wait(13));

	// Слой 4
	this.instance_7 = new lib.curly_locon4();
	this.instance_7.setTransform(84.5,-255.1,1,1,0,0,0,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(30));

	// Слой 3
	this.instance_8 = new lib.rapunzel_fringle5();
	this.instance_8.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(30));

	// Слой 7
	this.instance_9 = new lib.head1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_10 = new lib.body4_2_img();
	this.instance_10.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(30));

	// Слой 6
	this.instance_11 = new lib.curly_locon3();
	this.instance_11.setTransform(-145.6,-332.4,1.386,1.564,6.5,0,0,2.6,-215.4);

	this.instance_12 = new lib.curly_locon3();
	this.instance_12.setTransform(-124.1,-329.4,1.386,1.483,0.9,0,0,2.8,-215.7);

	this.instance_13 = new lib.curly_locon3();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_14 = new lib.curly_locon3();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,676.3);
p.frameBounds = [rect, new cjs.Rectangle(-442.4,-421.9,805,676.3), new cjs.Rectangle(-458.3,-421.9,820.9,676.3), new cjs.Rectangle(-466.8,-421.9,829.4,676.3), new cjs.Rectangle(-467.3,-421.9,829.8,676.3), new cjs.Rectangle(-464.6,-421.9,827.2,676.3), new cjs.Rectangle(-461.5,-421.9,824.1,676.3), new cjs.Rectangle(-458.5,-421.9,821,676.3), new cjs.Rectangle(-455.4,-421.9,817.9,676.3), new cjs.Rectangle(-452.3,-421.9,814.8,676.3), new cjs.Rectangle(-449.2,-421.9,811.7,676.3), new cjs.Rectangle(-446.1,-421.9,808.7,676.3), new cjs.Rectangle(-443,-421.9,805.6,676.3), new cjs.Rectangle(-439.9,-421.9,802.5,676.3), rect=new cjs.Rectangle(-437.5,-421.9,800,676.3), rect, rect, rect, new cjs.Rectangle(-440.2,-421.9,802.7,676.3), new cjs.Rectangle(-448.5,-421.9,811,676.3), new cjs.Rectangle(-457.3,-421.9,819.8,676.3), new cjs.Rectangle(-465.3,-421.9,827.9,676.3), new cjs.Rectangle(-472.2,-421.9,834.8,676.3), new cjs.Rectangle(-477.7,-421.9,840.3,676.3), new cjs.Rectangle(-482,-421.9,844.6,676.3), new cjs.Rectangle(-485.1,-421.9,847.7,676.3), new cjs.Rectangle(-487.3,-421.9,849.9,676.3), new cjs.Rectangle(-488.2,-421.9,850.7,676.3), new cjs.Rectangle(-488.3,-421.9,850.9,676.3), new cjs.Rectangle(-437.5,-421.9,800,676.3)];


(lib.pricheska40 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.ployka();
	this.instance.setTransform(-333.6,-49.8,0.781,0.781,0,32.7,-147.3,-0.2,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 14
	this.instance_1 = new lib.table_img();
	this.instance_1.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 15
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 4
	this.instance_5 = new lib.curly_locon4();
	this.instance_5.setTransform(84.5,-255.1,1,1,0,0,0,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 3
	this.instance_6 = new lib.rapunzel_fringle5();
	this.instance_6.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.head1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_8 = new lib.body4_2_img();
	this.instance_8.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(1));

	// Слой 6
	this.instance_9 = new lib.curly_locon3();
	this.instance_9.setTransform(-145.6,-332.4,1.386,1.564,6.5,0,0,2.6,-215.4);

	this.instance_10 = new lib.curly_locon3();
	this.instance_10.setTransform(-124.1,-329.4,1.386,1.483,0.9,0,0,2.8,-215.7);

	this.instance_11 = new lib.curly_locon3();
	this.instance_11.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_12 = new lib.curly_locon3();
	this.instance_12.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,676.3);
p.frameBounds = [rect];


(lib.pricheska39 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_51 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(51).call(this.frame_51).wait(1));

	// Слой 14
	this.instance = new lib.table_img();
	this.instance.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(52));

	// Слой 2
	this.instance_1 = new lib.rapunzel_hairstyle44();
	this.instance_1.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(52));

	// Слой 5
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(52));

	// Слой 15
	this.instance_3 = new lib.lokon_straight3();
	this.instance_3.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(52));

	// Слой 4
	this.instance_4 = new lib.curly_locon4();
	this.instance_4.setTransform(84.5,-255.1,1,1,0,0,0,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(52));

	// Слой 3
	this.instance_5 = new lib.rapunzel_fringle5();
	this.instance_5.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(52));

	// Слой 7
	this.instance_6 = new lib.head1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_7 = new lib.body4_2_img();
	this.instance_7.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(52));

	// Слой 13
	this.instance_8 = new lib.lokon_straight3();
	this.instance_8.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.instance_9 = new lib.curly_locon3();
	this.instance_9.setTransform(-145.5,-332.7,1.386,1.044,6.5,0,0,2.7,-215.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(6).to({regX:2.6,scaleY:0.71,x:-145.6},14).to({_off:true,regX:2.7,scaleY:1.04,x:-145.5},1).wait(31));
	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(20).to({_off:false},1).to({regX:2.6,regY:-215.4,scaleY:1.56,x:-145.6,y:-332.4},7).wait(24));

	// Слой 11
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_11 = new lib.curly_locon3();
	this.instance_11.setTransform(-124.2,-329.3,1.386,1.055,-1.8,0,0,2.7,-215.7);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(30).to({regX:2.7,scaleY:0.76,x:-124.2},13).to({_off:true,regY:-215.7,scaleY:1.06,y:-329.3},1).wait(8));
	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(43).to({_off:false},1).to({regX:2.8,scaleY:1.48,rotation:0.9,x:-124.1,y:-329.4},7).wait(1));

	// Слой 6
	this.instance_12 = new lib.curly_locon3();
	this.instance_12.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_13 = new lib.curly_locon3();
	this.instance_13.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(52));

	// Слой 10
	this.instance_14 = new lib.ployka();
	this.instance_14.setTransform(-346.7,-61.7,0.781,0.781,0,43.3,-136.7,-0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({skewX:110.1,skewY:-69.9,x:-286.7,y:94.1},6).to({regX:-0.2,regY:0,skewX:93.3,skewY:-86.7,x:-280.7,y:-44.8},14).wait(1).to({x:-233.7,y:165.2},9).to({x:-216.7,y:-19.8},13).wait(1).to({regY:-0.1,skewX:32.7,skewY:-147.3,x:-333.6,y:-49.8},7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-452.2,-421.9,814.8,725);
p.frameBounds = [rect, new cjs.Rectangle(-458.1,-421.9,820.6,725), new cjs.Rectangle(-459.7,-421.9,822.3,725), new cjs.Rectangle(-456.2,-421.9,818.7,725), new cjs.Rectangle(-447.6,-421.9,810.1,725), rect=new cjs.Rectangle(-437.5,-421.9,800,725), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-421.9,800,702.9), new cjs.Rectangle(-437.5,-421.9,800,680.8), rect=new cjs.Rectangle(-437.5,-421.9,800,676.3), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska38 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 14
	this.instance = new lib.table_img();
	this.instance.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.rapunzel_hairstyle44();
	this.instance_1.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 5
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 15
	this.instance_3 = new lib.lokon_straight3();
	this.instance_3.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.curly_locon4();
	this.instance_4.setTransform(84.5,-255.1,1,1,0,0,0,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 3
	this.instance_5 = new lib.rapunzel_fringle5();
	this.instance_5.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 7
	this.instance_6 = new lib.head1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_7 = new lib.body4_2_img();
	this.instance_7.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Слой 13
	this.instance_8 = new lib.lokon_straight3();
	this.instance_8.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 11
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 16
	this.instance_10 = new lib.curly_locon3();
	this.instance_10.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 6
	this.instance_11 = new lib.curly_locon3();
	this.instance_11.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 10
	this.instance_12 = new lib.ployka();
	this.instance_12.setTransform(-346.7,-61.7,0.781,0.781,0,43.3,-136.7,-0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-452.2,-421.9,814.8,725);
p.frameBounds = [rect];


(lib.pricheska37 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_55 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(55).call(this.frame_55).wait(1));

	// Слой 14
	this.instance = new lib.table_img();
	this.instance.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(56));

	// Слой 2
	this.instance_1 = new lib.rapunzel_hairstyle44();
	this.instance_1.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(56));

	// Слой 5
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(56));

	// Слой 15
	this.instance_3 = new lib.lokon_straight3();
	this.instance_3.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(56));

	// Слой 4
	this.instance_4 = new lib.curly_locon4();
	this.instance_4.setTransform(84.5,-255.1,1,1,0,0,0,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(56));

	// Слой 3
	this.instance_5 = new lib.rapunzel_fringle5();
	this.instance_5.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(56));

	// Слой 7
	this.instance_6 = new lib.head1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_7 = new lib.body4_2_img();
	this.instance_7.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(56));

	// Слой 13
	this.instance_8 = new lib.lokon_straight3();
	this.instance_8.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(56));

	// Слой 11
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(56));

	// Слой 16
	this.instance_10 = new lib.curly_locon3();
	this.instance_10.setTransform(31.3,-300.6,1.386,0.596,0,1.8,-178.2,2.7,-215.5);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(46).to({_off:false},0).to({regY:-215.6,scaleY:1.39,y:-300.9},7).wait(3));

	// Слой 9
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(30).to({regY:-215.5,scaleY:0.6,y:-300.6},15).to({_off:true},1).wait(10));

	// Слой 6
	this.instance_12 = new lib.curly_locon3();
	this.instance_12.setTransform(52.5,-304.4,1.386,0.491,0,-6.5,173.5,2.8,-215.6);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(24).to({_off:false},0).to({regY:-215.5,scaleY:1.39,y:-304.3},6).wait(26));

	// Слой 8
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(9).to({regY:-215.6,scaleY:0.49,y:-304.4},14).to({_off:true},1).wait(32));

	// Слой 10
	this.instance_14 = new lib.ployka();
	this.instance_14.setTransform(239.3,-115.4,0.781,0.781,-29.8,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({regY:0.1,rotation:-112.6,x:167.4,y:71.4},9).to({regX:0,regY:0,rotation:-100.1,x:171.3,y:-120.6},14).to({x:117.3,y:124.2},7).to({x:146.3,y:-72.8},15).to({x:-222.7,y:-45.8},9).to({regX:-0.1,regY:0.1,rotation:0,skewX:43.3,skewY:-136.7,x:-346.7,y:-61.7},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,753.3);
p.frameBounds = [rect, rect=new cjs.Rectangle(-437.5,-421.9,800,753.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-421.9,800,753.3), new cjs.Rectangle(-437.5,-421.9,800,729.3), rect=new cjs.Rectangle(-437.5,-421.9,800,725), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-452.2,-421.9,814.8,725)];


(lib.pricheska36 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 14
	this.instance = new lib.table_img();
	this.instance.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.rapunzel_hairstyle44();
	this.instance_1.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 5
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 15
	this.instance_3 = new lib.lokon_straight3();
	this.instance_3.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.curly_locon4();
	this.instance_4.setTransform(84.5,-255.1,1,1,0,0,0,-14,-138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 3
	this.instance_5 = new lib.rapunzel_fringle5();
	this.instance_5.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 7
	this.instance_6 = new lib.head1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_7 = new lib.body4_2_img();
	this.instance_7.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(1));

	// Слой 13
	this.instance_8 = new lib.lokon_straight3();
	this.instance_8.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 11
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 9
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 8
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 10
	this.instance_12 = new lib.ployka();
	this.instance_12.setTransform(239.3,-115.4,0.781,0.781,-29.8,0,0,-0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,753.3);
p.frameBounds = [rect];


(lib.pricheska35 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_20 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(20).call(this.frame_20).wait(1));

	// Слой 10
	this.instance = new lib.ployka();
	this.instance.setTransform(246.4,44.5,0.781,0.781,-99.8);

	this.instance_1 = new lib.ployka2();
	this.instance_1.setTransform(225.4,44.5,0.781,0.781,-99.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,x:225.4},3).wait(11).to({_off:false,x:189.4,y:-194.5},1).to({regX:-0.1,rotation:-29.8,x:239.3,y:-115.4},5).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},3).to({x:189.4,y:-194.5},11).to({_off:true},1).wait(6));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(21));

	// Слой 2
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(21));

	// Слой 5
	this.instance_4 = new lib.rapunzel_hairstyle44();
	this.instance_4.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(21));

	// Слой 15
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(21));

	// Слой 4
	this.instance_6 = new lib.curly_locon4();
	this.instance_6.setTransform(84.5,-255.1,1,0.273,0,0,0,-14,-138.1);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(15).to({_off:false},0).to({scaleY:1},5).wait(1));

	// Слой 6
	this.instance_7 = new lib.lokon_straight3();
	this.instance_7.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(2).to({regY:-211.9,scaleY:0.81,y:-265.7},1).to({regY:-211.8,scaleY:0.22,skewX:-6.2,skewY:173.8,x:83.7},11).to({_off:true},1).wait(6));

	// Слой 3
	this.instance_8 = new lib.rapunzel_fringle5();
	this.instance_8.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(21));

	// Слой 7
	this.instance_9 = new lib.head1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_10 = new lib.body4_2_img();
	this.instance_10.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(21));

	// Слой 13
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(21));

	// Слой 11
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(21));

	// Слой 9
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(21));

	// Слой 8
	this.instance_14 = new lib.lokon_straight3();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,824.5,753.3);
p.frameBounds = [rect, new cjs.Rectangle(-437.5,-421.9,817.4,753.3), new cjs.Rectangle(-437.5,-421.9,810.4,753.3), new cjs.Rectangle(-437.5,-421.9,803.5,753.3), new cjs.Rectangle(-437.5,-421.9,800.1,753.3), rect=new cjs.Rectangle(-437.5,-421.9,800,753.3), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.ployka();
	this.instance.setTransform(246.4,44.5,0.781,0.781,-99.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 14
	this.instance_1 = new lib.table_img();
	this.instance_1.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 15
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 6
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 3
	this.instance_6 = new lib.rapunzel_fringle5();
	this.instance_6.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.head1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_8 = new lib.body4_2_img();
	this.instance_8.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(1));

	// Слой 13
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 11
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 9
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 8
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,824.5,753.3);
p.frameBounds = [rect];


(lib.pricheska33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 10
	this.instance = new lib.ployka();
	this.instance.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-99.8,x:246.4,y:44.5},9).wait(1));

	// Слой 14
	this.instance_1 = new lib.table_img();
	this.instance_1.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 2
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 5
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 15
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 6
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 3
	this.instance_6 = new lib.rapunzel_fringle5();
	this.instance_6.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 7
	this.instance_7 = new lib.head1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_8 = new lib.body4_2_img();
	this.instance_8.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 13
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 11
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 9
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 8
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,753.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-421.9,824.5,753.3)];


(lib.pricheska32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.ployka();
	this.instance.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 14
	this.instance_1 = new lib.table_img();
	this.instance_1.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 15
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 6
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 3
	this.instance_6 = new lib.rapunzel_fringle5();
	this.instance_6.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.head1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_8 = new lib.body4_2_img();
	this.instance_8.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(1));

	// Слой 13
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 11
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 9
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 8
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,753.3);
p.frameBounds = [rect];


(lib.pricheska31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 10
	this.instance = new lib.ployka();
	this.instance.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10));

	// Слой 14
	this.instance_1 = new lib.table_img();
	this.instance_1.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 2
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 5
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 15
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 6
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 3
	this.instance_6 = new lib.rapunzel_fringle5();
	this.instance_6.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 7
	this.instance_7 = new lib.head1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_8 = new lib.body4_2_img();
	this.instance_8.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 13
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 11
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 9
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 8
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 4
	this.instance_13 = new lib.zakolka();
	this.instance_13.setTransform(142.6,-326.9,1,1,29.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({rotation:7.9,x:38.6,y:-352.8},8).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,753.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.ployka();
	this.instance.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 14
	this.instance_1 = new lib.table_img();
	this.instance_1.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.rapunzel_hairstyle44();
	this.instance_2.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 15
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 6
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 3
	this.instance_6 = new lib.rapunzel_fringle5();
	this.instance_6.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.head1_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_8 = new lib.body4_2_img();
	this.instance_8.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(1));

	// Слой 13
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 11
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 9
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 8
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 4
	this.instance_13 = new lib.zakolka();
	this.instance_13.setTransform(142.6,-326.9,1,1,29.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,753.3);
p.frameBounds = [rect];


(lib.pricheska29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.zakolka();
	this.instance.setTransform(226.6,120.9,1,1,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:29.7,x:142.6,y:-326.9},9).wait(1));

	// Слой 10
	this.instance_1 = new lib.ployka();
	this.instance_1.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 2
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 5
	this.instance_4 = new lib.rapunzel_hairstyle44();
	this.instance_4.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 15
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 6
	this.instance_6 = new lib.lokon_straight3();
	this.instance_6.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 3
	this.instance_7 = new lib.rapunzel_fringle5();
	this.instance_7.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 7
	this.instance_8 = new lib.head1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_9 = new lib.body4_2_img();
	this.instance_9.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 13
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 11
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 9
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 8
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,753.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.zakolka();
	this.instance.setTransform(226.6,120.9,1,1,6.5);

	this.instance_1 = new lib.ployka();
	this.instance_1.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 2
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(19,-346.2,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 5
	this.instance_4 = new lib.rapunzel_hairstyle44();
	this.instance_4.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 15
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.lokon_straight3();
	this.instance_6.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 3
	this.instance_7 = new lib.rapunzel_fringle5();
	this.instance_7.setTransform(-48.2,-286.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 7
	this.instance_8 = new lib.head1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_9 = new lib.body4_2_img();
	this.instance_9.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(1));

	// Слой 13
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 11
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 9
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 8
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.9,800,753.3);
p.frameBounds = [rect];


(lib.pricheska27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_79 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Слой 10
	this.instance = new lib.zakolka();
	this.instance.setTransform(226.6,120.9,1,1,6.5);

	this.instance_1 = new lib.ployka();
	this.instance_1.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(80));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(80));

	// Слой 17
	this.instance_3 = new lib.lokon_straight3();
	this.instance_3.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({skewX:-152,skewY:28,x:33.7,y:-367.7},9).to({regX:10.1,scaleY:0.76,skewX:-120.7,skewY:59.3,x:35.3,y:-343.5},7).to({scaleY:0.69,skewX:-166.9,skewY:13.1,x:30.3,y:-333.5},7).to({regX:10,regY:-211.8,scaleY:0.58,skewX:-129.5,skewY:50.5,x:28.4,y:-365.6},9).to({regX:10.1,scaleY:0.48,skewX:-171.6,skewY:8.4,x:28.3,y:-365.5},7).to({regX:10.2,skewX:-151.9,skewY:28.1,alpha:0.012},6).to({_off:true},1).wait(34));

	// Слой 16
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({skewX:-127.7,skewY:52.3,x:45.7,y:-343.7},9).to({regX:9.9,regY:-211.8,scaleY:0.78,skewX:-163.7,skewY:16.3,x:38.6,y:-332.8},7).to({regX:10,scaleY:0.66,skewX:-148.7,skewY:31.3,x:38.5,y:-337.1},7).to({scaleY:0.56,skewX:-169.4,skewY:10.6,x:36.5,y:-369.1},9).to({regX:10.1,scaleY:0.42,skewX:-151.5,skewY:28.5,y:-369},7).to({regX:10,skewX:-129.8,skewY:50.2,alpha:0.012},6).to({_off:true},1).wait(34));

	// Слой 4
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regY:-211.9,skewX:-98.2,skewY:81.8,x:55.7,y:-323.8},9).to({regX:10.1,scaleY:0.73,skewX:-148.6,skewY:31.4,x:63.7,y:-327.9},7).to({regY:-212,scaleY:0.64,skewX:-129.4,skewY:50.6,x:52.7,y:-337.9},7).to({scaleY:0.51,skewX:-150.4,skewY:29.6,x:50.9,y:-385.9},9).to({regX:10,regY:-212.1,scaleY:0.39,skewX:-125.7,skewY:54.3,x:43.4,y:-375.9},7).to({skewX:-178.7,skewY:1.3,y:-376,alpha:0.012},6).to({_off:true},1).wait(34));

	// Слой 2
	this.instance_6 = new lib.rapunzel_hairstyle44();
	this.instance_6.setTransform(19,-346.2,1,1,0,0,180);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({_off:false},0).to({alpha:1},36).wait(35));

	// Слой 5
	this.instance_7 = new lib.rapunzel_hairstyle44();
	this.instance_7.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(80));

	// Слой 15
	this.instance_8 = new lib.lokon_straight3();
	this.instance_8.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(80));

	// Слой 6
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(80));

	// Слой 3
	this.instance_10 = new lib.rapunzel_fringle5();
	this.instance_10.setTransform(-48.2,-286.9);
	this.instance_10.alpha = 0.012;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(35).to({_off:false},0).to({alpha:1},10).wait(35));

	// Слой 22
	this.instance_11 = new lib.rapunzel_fringle4();
	this.instance_11.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(40).to({alpha:0.012},5).to({_off:true},1).wait(34));

	// Слой 7
	this.instance_12 = new lib.head1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_13 = new lib.body4_2_img();
	this.instance_13.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(80));

	// Слой 13
	this.instance_14 = new lib.lokon_straight3();
	this.instance_14.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(80));

	// Слой 11
	this.instance_15 = new lib.lokon_straight3();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(80));

	// Слой 9
	this.instance_16 = new lib.lokon_straight3();
	this.instance_16.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(80));

	// Слой 8
	this.instance_17 = new lib.lokon_straight3();
	this.instance_17.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-437.5,-409.8,857,741.2), new cjs.Rectangle(-437.5,-409.8,890.5,741.2), new cjs.Rectangle(-437.5,-409.8,895,741.2), new cjs.Rectangle(-437.5,-465.7,896.7,797.1), new cjs.Rectangle(-437.5,-576.3,898.2,907.7), new cjs.Rectangle(-437.5,-668.4,897.5,999.8), new cjs.Rectangle(-437.5,-737.5,892.9,1068.9), new cjs.Rectangle(-437.5,-713,876.6,1044.4), new cjs.Rectangle(-437.5,-688.2,854.9,1019.6), new cjs.Rectangle(-437.5,-663.1,828.4,994.5), new cjs.Rectangle(-437.5,-672.5,800,1003.9), new cjs.Rectangle(-437.5,-678.2,800,1009.6), new cjs.Rectangle(-437.5,-680.9,800,1012.3), new cjs.Rectangle(-437.5,-680.4,800,1011.8), new cjs.Rectangle(-437.5,-670.7,800,1002.1), new cjs.Rectangle(-437.5,-660.8,800,992.2), new cjs.Rectangle(-437.5,-650.7,800,982.1), new cjs.Rectangle(-437.5,-640.6,800,972), new cjs.Rectangle(-437.5,-638.1,800,969.5), new cjs.Rectangle(-437.5,-643.3,800,974.7), new cjs.Rectangle(-437.5,-644,800,975.4), new cjs.Rectangle(-437.5,-638.9,800,970.3), new cjs.Rectangle(-437.5,-632.3,800,963.7), new cjs.Rectangle(-437.5,-624.6,800,956), new cjs.Rectangle(-437.5,-622,800,953.4), new cjs.Rectangle(-437.5,-623.7,800,955.1), new cjs.Rectangle(-437.5,-624.9,800,956.3), new cjs.Rectangle(-437.5,-625.6,800,957), new cjs.Rectangle(-437.5,-625.8,800,957.2), new cjs.Rectangle(-437.5,-625.5,800,956.9), new cjs.Rectangle(-437.5,-615.4,800,946.8), new cjs.Rectangle(-437.5,-605.2,800,936.6), new cjs.Rectangle(-437.5,-594.5,800,925.9), new cjs.Rectangle(-437.5,-591.4,800,922.8), new cjs.Rectangle(-437.5,-591.6,800,923), new cjs.Rectangle(-437.5,-588.8,800,920.2), new cjs.Rectangle(-437.5,-583.2,800,914.6), new cjs.Rectangle(-437.5,-582.9,800,914.3), new cjs.Rectangle(-437.5,-581.9,800,913.3), new cjs.Rectangle(-437.5,-580.3,800,911.7), new cjs.Rectangle(-437.5,-577.7,800,909.1), new cjs.Rectangle(-437.5,-574.7,800,906.1), new cjs.Rectangle(-437.5,-571.3,800,902.7), rect=new cjs.Rectangle(-437.5,-421.9,800,753.3), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.zakolka();
	this.instance.setTransform(226.6,120.9,1,1,6.5);

	this.instance_1 = new lib.ployka();
	this.instance_1.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 15
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 6
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 23
	this.instance_6 = new lib.lokon_straight2();
	this.instance_6.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 22
	this.instance_7 = new lib.rapunzel_fringle4();
	this.instance_7.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 7
	this.instance_8 = new lib.head1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_9 = new lib.body4_2_img();
	this.instance_9.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(1));

	// Слой 13
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 11
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 9
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 8
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect];


(lib.pricheska25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 10
	this.instance = new lib.zakolka();
	this.instance.setTransform(226.6,120.9,1,1,6.5);

	this.instance_1 = new lib.ployka();
	this.instance_1.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(10));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 5
	this.instance_3 = new lib.rapunzel_hairstyle44();
	this.instance_3.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 15
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 6
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 23
	this.instance_6 = new lib.lokon_straight2();
	this.instance_6.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 22
	this.instance_7 = new lib.rapunzel_fringle4();
	this.instance_7.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 7
	this.instance_8 = new lib.head1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_9 = new lib.body4_2_img();
	this.instance_9.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 13
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 11
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 9
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 8
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

	// Слой 2
	this.instance_14 = new lib.zakolka();
	this.instance_14.setTransform(-235.8,-354.4,1,1,168);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({rotation:200.2,x:-137.8,y:-364.4},8).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zakolka();
	this.instance.setTransform(-235.8,-354.4,1,1,168);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.ployka();
	this.instance_2.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 5
	this.instance_4 = new lib.rapunzel_hairstyle44();
	this.instance_4.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 15
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.lokon_straight3();
	this.instance_6.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 23
	this.instance_7 = new lib.lokon_straight2();
	this.instance_7.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 22
	this.instance_8 = new lib.rapunzel_fringle4();
	this.instance_8.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 7
	this.instance_9 = new lib.head1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_10 = new lib.body4_2_img();
	this.instance_10.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 13
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 11
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 9
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 8
	this.instance_14 = new lib.lokon_straight3();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect];


(lib.pricheska23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 2
	this.instance = new lib.zakolka();
	this.instance.setTransform(211.1,111);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-156.8,x:120.1,y:-368.7},8).to({rotation:-192,x:-235.8,y:-354.4},6).wait(1));

	// Слой 10
	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.ployka();
	this.instance_2.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(15));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15));

	// Слой 5
	this.instance_4 = new lib.rapunzel_hairstyle44();
	this.instance_4.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(15));

	// Слой 15
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(15));

	// Слой 6
	this.instance_6 = new lib.lokon_straight3();
	this.instance_6.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(15));

	// Слой 23
	this.instance_7 = new lib.lokon_straight2();
	this.instance_7.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(15));

	// Слой 22
	this.instance_8 = new lib.rapunzel_fringle4();
	this.instance_8.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(15));

	// Слой 7
	this.instance_9 = new lib.head1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_10 = new lib.body4_2_img();
	this.instance_10.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(15));

	// Слой 13
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(15));

	// Слой 11
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(15));

	// Слой 9
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(15));

	// Слой 8
	this.instance_14 = new lib.lokon_straight3();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.zakolka();
	this.instance.setTransform(226.6,120.9,1,1,6.5);

	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(211.1,111);

	this.instance_2 = new lib.ployka();
	this.instance_2.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 5
	this.instance_4 = new lib.rapunzel_hairstyle44();
	this.instance_4.setTransform(-135,-346.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 15
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.lokon_straight3();
	this.instance_6.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 23
	this.instance_7 = new lib.lokon_straight2();
	this.instance_7.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 22
	this.instance_8 = new lib.rapunzel_fringle4();
	this.instance_8.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 7
	this.instance_9 = new lib.head1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_10 = new lib.body4_2_img();
	this.instance_10.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 13
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 11
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 9
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 8
	this.instance_14 = new lib.lokon_straight3();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect];


(lib.pricheska21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_42 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(42).call(this.frame_42).wait(1));

	// Слой 10
	this.instance = new lib.zakolka();
	this.instance.setTransform(226.6,120.9,1,1,6.5);

	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(211.1,111);

	this.instance_2 = new lib.ployka();
	this.instance_2.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(43));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(43));

	// Слой 5
	this.instance_4 = new lib.rapunzel_hairstyle44();
	this.instance_4.setTransform(-135,-346.2);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(17).to({_off:false},0).to({alpha:1},24).wait(2));

	// Слой 4
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({scaleY:0.67,rotation:121.9,x:-155.7,y:-343.8},8).to({scaleY:0.56,rotation:101.9},9).to({regY:-211.9,scaleY:0.51,rotation:176.4,x:-147.1,y:-373.2},9).to({regY:-212.1,scaleY:0.37,rotation:145.7,x:-153,y:-382.9},8).to({regX:9.7,scaleY:0.3,rotation:171.9,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 3
	this.instance_6 = new lib.lokon_straight3();
	this.instance_6.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regY:-212.1,scaleY:0.59,rotation:71.6,x:-162.6,y:-325.9},8).to({regY:-211.8,scaleY:0.55,rotation:152.1,x:-162.7,y:-342},9).to({regX:9.7,regY:-212.1,scaleY:0.49,rotation:152.8,x:-158,y:-378.6},9).to({regX:9.6,scaleY:0.39,rotation:121.3},8).to({regY:-212,scaleY:0.3,rotation:149.8,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_7 = new lib.lokon_straight3();
	this.instance_7.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({scaleY:0.67,rotation:158.9,x:-135.2,y:-353.6},8).to({scaleY:0.61,rotation:124.4,y:-339.7},9).to({regX:10,scaleY:0.53,rotation:128.2,x:-155.3,y:-355.9},9).to({regY:-211.9,scaleY:0.37,rotation:167.5,x:-148.2,y:-379.9},8).to({regY:-212.1,scaleY:0.26,rotation:122,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 15
	this.instance_8 = new lib.lokon_straight3();
	this.instance_8.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(43));

	// Слой 6
	this.instance_9 = new lib.lokon_straight3();
	this.instance_9.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(43));

	// Слой 23
	this.instance_10 = new lib.lokon_straight2();
	this.instance_10.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(43));

	// Слой 22
	this.instance_11 = new lib.rapunzel_fringle4();
	this.instance_11.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(43));

	// Слой 7
	this.instance_12 = new lib.head1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_13 = new lib.body4_2_img();
	this.instance_13.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(43));

	// Слой 13
	this.instance_14 = new lib.lokon_straight3();
	this.instance_14.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(43));

	// Слой 11
	this.instance_15 = new lib.lokon_straight3();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(43));

	// Слой 9
	this.instance_16 = new lib.lokon_straight3();
	this.instance_16.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(43));

	// Слой 8
	this.instance_17 = new lib.lokon_straight3();
	this.instance_17.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(43));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, new cjs.Rectangle(-462.1,-409.8,824.7,741.2), new cjs.Rectangle(-506.4,-409.8,869,741.2), new cjs.Rectangle(-510.9,-409.8,873.4,741.2), new cjs.Rectangle(-503.4,-423.9,865.9,755.3), new cjs.Rectangle(-488.6,-527.2,851.2,858.6), new cjs.Rectangle(-462.9,-603.2,825.4,934.6), new cjs.Rectangle(-437.5,-646.6,800,978), new cjs.Rectangle(-437.5,-635.9,800,967.3), new cjs.Rectangle(-437.5,-624.4,800,955.8), new cjs.Rectangle(-437.5,-611.5,800,942.9), new cjs.Rectangle(-437.5,-598,800,929.4), new cjs.Rectangle(-437.5,-583.6,800,915), new cjs.Rectangle(-437.5,-568,800,899.4), new cjs.Rectangle(-437.5,-552.3,800,883.7), new cjs.Rectangle(-437.5,-556.8,800,888.2), new cjs.Rectangle(-437.5,-573.7,800,905.1), new cjs.Rectangle(-437.5,-575.1,800,906.5), new cjs.Rectangle(-437.5,-576.9,800,908.3), new cjs.Rectangle(-437.5,-578.9,800,910.3), new cjs.Rectangle(-437.5,-580.6,800,912), new cjs.Rectangle(-437.5,-582.4,800,913.8), new cjs.Rectangle(-437.5,-584.8,800,916.2), new cjs.Rectangle(-437.5,-595.8,800,927.2), new cjs.Rectangle(-437.5,-601.8,800,933.2), new cjs.Rectangle(-437.5,-602.9,800,934.3), new cjs.Rectangle(-437.5,-596.7,800,928.1), new cjs.Rectangle(-437.5,-589.8,800,921.2), new cjs.Rectangle(-437.5,-582.2,800,913.6), new cjs.Rectangle(-437.5,-573.9,800,905.3), new cjs.Rectangle(-437.5,-564.8,800,896.2), new cjs.Rectangle(-437.5,-556.9,800,888.3), new cjs.Rectangle(-437.5,-554.5,800,885.9), new cjs.Rectangle(-437.5,-550.4,800,881.8), new cjs.Rectangle(-437.5,-541.2,800,872.6), new cjs.Rectangle(-437.5,-536.3,800,867.7), new cjs.Rectangle(-437.5,-535,800,866.4), new cjs.Rectangle(-437.5,-532.7,800,864.1), new cjs.Rectangle(-437.5,-529.6,800,861), new cjs.Rectangle(-437.5,-525.8,800,857.2), new cjs.Rectangle(-437.5,-521.4,800,852.8), new cjs.Rectangle(-437.5,-409.8,800,741.2)];


(lib.pricheska20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.zakolka();
	this.instance.setTransform(226.6,120.9,1,1,6.5);

	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(211.1,111);

	this.instance_2 = new lib.ployka();
	this.instance_2.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 15
	this.instance_4 = new lib.lokon_straight3();
	this.instance_4.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 6
	this.instance_5 = new lib.lokon_straight3();
	this.instance_5.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 23
	this.instance_6 = new lib.lokon_straight2();
	this.instance_6.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 22
	this.instance_7 = new lib.rapunzel_fringle4();
	this.instance_7.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 7
	this.instance_8 = new lib.head1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_9 = new lib.body4_2_img();
	this.instance_9.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(1));

	// Слой 13
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 11
	this.instance_11 = new lib.lokon_straight3();
	this.instance_11.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 9
	this.instance_12 = new lib.lokon_straight3();
	this.instance_12.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 8
	this.instance_13 = new lib.lokon_straight3();
	this.instance_13.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect];


(lib.pricheska19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_141 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(141).call(this.frame_141).wait(1));

	// Слой 2
	this.instance = new lib.brush2();
	this.instance.setTransform(202.9,-100.4,0.6,0.6,0,-124,56);

	this.instance_1 = new lib.brush4();
	this.instance_1.setTransform(154.9,-121.4,0.6,0.6,0,-124,56);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:158.9,y:-130.4},4).to({x:180.9,y:32.6},14).to({_off:true,x:154.9,y:-121.4},14).wait(91).to({_off:false,rotation:124,skewX:0,skewY:0,x:-271,y:4.9},10).to({rotation:45.6,x:-344,y:-42.1,alpha:0.012},7).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(18).to({_off:false},14).to({x:175.9,y:2.9},12).to({x:232.9,y:-24.1},5).to({_off:true},1).wait(47).to({_off:false,rotation:124,skewX:0,skewY:0,x:-322,y:-11.5},0).to({x:-241,y:-159.5},6).to({x:-269,y:2.9},10).to({x:-257,y:-139.1},10).to({_off:true,x:-271,y:4.9},10).wait(9));

	// Слой 10
	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(226.6,120.9,1,1,6.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(211.1,111);

	this.instance_4 = new lib.ployka();
	this.instance_4.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(142));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(142));

	// Слой 5
	this.instance_6 = new lib.briz1_2();
	this.instance_6.setTransform(-222.4,-42,0.32,0.59,0,6.7,-173.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(113).to({alpha:0.012},11).to({_off:true},1).wait(17));

	// Слой 4
	this.instance_7 = new lib.briz1_2();
	this.instance_7.setTransform(127.6,-23,0.32,0.59,-6.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(15).to({alpha:0.012},9).to({_off:true},1).wait(117));

	// Слой 15
	this.instance_8 = new lib.lokon_straight3();
	this.instance_8.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(111).to({_off:false},0).to({alpha:1},9).wait(22));

	// Слой 19
	this.instance_9 = new lib.lokon_straight2();
	this.instance_9.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(120).to({alpha:0.012},9).to({_off:true},1).wait(12));

	// Слой 6
	this.instance_10 = new lib.lokon_straight3();
	this.instance_10.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);
	this.instance_10.alpha = 0.012;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(12).to({_off:false},0).to({alpha:1},9).wait(121));

	// Слой 23
	this.instance_11 = new lib.lokon_straight2();
	this.instance_11.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(142));

	// Слой 22
	this.instance_12 = new lib.rapunzel_fringle4();
	this.instance_12.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(142));

	// Слой 7
	this.instance_13 = new lib.head1_img();
	this.instance_13.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_14 = new lib.body4_2_img();
	this.instance_14.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(142));

	// Слой 13
	this.instance_15 = new lib.lokon_straight3();
	this.instance_15.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);
	this.instance_15.alpha = 0.012;
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(85).to({_off:false},0).to({alpha:1},8).wait(49));

	// Слой 11
	this.instance_16 = new lib.lokon_straight3();
	this.instance_16.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);
	this.instance_16.alpha = 0.012;
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(78).to({_off:false},0).to({alpha:1},8).wait(56));

	// Слой 9
	this.instance_17 = new lib.lokon_straight3();
	this.instance_17.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);
	this.instance_17.alpha = 0.012;
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(69).to({_off:false},0).to({alpha:1},8).wait(65));

	// Слой 8
	this.instance_18 = new lib.lokon_straight3();
	this.instance_18.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);
	this.instance_18.alpha = 0.012;
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(60).to({_off:false},0).to({alpha:1},8).wait(74));

	// Слой 20
	this.instance_19 = new lib.lokon_straight2();
	this.instance_19.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).to({_off:true},93).wait(49));

	// Слой 21
	this.instance_20 = new lib.lokon_straight2();
	this.instance_20.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).to({_off:true},86).wait(56));

	// Слой 25
	this.instance_21 = new lib.lokon_straight2();
	this.instance_21.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).to({_off:true},77).wait(65));

	// Слой 24
	this.instance_22 = new lib.lokon_straight2();
	this.instance_22.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).to({_off:true},68).wait(74));

	// Слой 3
	this.instance_23 = new lib.brush4();
	this.instance_23.setTransform(232.9,-24.1,0.6,0.6,0,-124,56);
	this.instance_23._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(50).to({_off:false},0).to({x:70.9,y:30.5},5).to({x:-308,y:20.5},40).to({rotation:124,skewX:0,skewY:0,x:-322,y:-11.5},1).to({_off:true},1).wait(45));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 2
	this.instance = new lib.brush2();
	this.instance.setTransform(67.9,75.6,0.6,0.6,0,0.5,-179.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewX:-124,skewY:-304,x:202.9,y:-100.4},9).wait(1));

	// Слой 10
	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(211.1,111);

	this.instance_3 = new lib.ployka();
	this.instance_3.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 14
	this.instance_4 = new lib.table_img();
	this.instance_4.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 5
	this.instance_5 = new lib.briz1_2();
	this.instance_5.setTransform(-222.4,-42,0.32,0.59,0,6.7,-173.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 4
	this.instance_6 = new lib.briz1_2();
	this.instance_6.setTransform(127.6,-23,0.32,0.59,-6.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 19
	this.instance_7 = new lib.lokon_straight2();
	this.instance_7.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 23
	this.instance_8 = new lib.lokon_straight2();
	this.instance_8.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 22
	this.instance_9 = new lib.rapunzel_fringle4();
	this.instance_9.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 7
	this.instance_10 = new lib.head1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_11 = new lib.body4_2_img();
	this.instance_11.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 20
	this.instance_12 = new lib.lokon_straight2();
	this.instance_12.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 21
	this.instance_13 = new lib.lokon_straight2();
	this.instance_13.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

	// Слой 25
	this.instance_14 = new lib.lokon_straight2();
	this.instance_14.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

	// Слой 24
	this.instance_15 = new lib.lokon_straight2();
	this.instance_15.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.brush2();
	this.instance.setTransform(67.9,75.6,0.6,0.6,0,0.5,-179.5);

	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(211.1,111);

	this.instance_3 = new lib.ployka();
	this.instance_3.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_4 = new lib.table_img();
	this.instance_4.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 5
	this.instance_5 = new lib.briz1_2();
	this.instance_5.setTransform(-222.4,-42,0.32,0.59,0,6.7,-173.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 4
	this.instance_6 = new lib.briz1_2();
	this.instance_6.setTransform(127.6,-23,0.32,0.59,-6.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 19
	this.instance_7 = new lib.lokon_straight2();
	this.instance_7.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 23
	this.instance_8 = new lib.lokon_straight2();
	this.instance_8.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 22
	this.instance_9 = new lib.rapunzel_fringle4();
	this.instance_9.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 7
	this.instance_10 = new lib.head1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_11 = new lib.body4_2_img();
	this.instance_11.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(1));

	// Слой 20
	this.instance_12 = new lib.lokon_straight2();
	this.instance_12.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 21
	this.instance_13 = new lib.lokon_straight2();
	this.instance_13.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 25
	this.instance_14 = new lib.lokon_straight2();
	this.instance_14.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 24
	this.instance_15 = new lib.lokon_straight2();
	this.instance_15.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect];


(lib.pricheska16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_71 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(1));

	// Слой 2
	this.instance = new lib.color2();
	this.instance.setTransform(223.3,-2.8,0.688,0.688,0,-13.2,166.8);

	this.instance_1 = new lib.color2_1();
	this.instance_1.setTransform(195.3,3.5,0.688,0.688,0,-13.2,166.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,x:195.3,y:3.5},4).to({_off:false},5).to({x:220.2,y:-2.8},5).to({_off:true},1).wait(32).to({_off:false,rotation:13.2,skewX:0,skewY:0,x:-317.8,y:-21.1},0).to({_off:true,x:-291.8,y:-0.8},5).to({_off:false},7).to({x:-388.8,y:-100.8,alpha:0.012},11).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},4).to({_off:true},5).wait(38).to({_off:false,rotation:13.2,skewX:0,skewY:0,x:-291.8,y:-0.8},5).to({_off:true},7).wait(13));

	// Слой 10
	this.instance_2 = new lib.brush2();
	this.instance_2.setTransform(67.9,75.6,0.6,0.6,0,0.5,-179.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(226.6,120.9,1,1,6.5);

	this.instance_4 = new lib.zakolka();
	this.instance_4.setTransform(211.1,111);

	this.instance_5 = new lib.ployka();
	this.instance_5.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(72));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(72));

	// Слой 5
	this.instance_7 = new lib.briz1_2();
	this.instance_7.setTransform(-230.4,-58,0.193,0.209,0,6.7,-173.3);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(52).to({_off:false},0).to({scaleX:0.32,scaleY:0.59,x:-222.4,y:-42},7).wait(13));

	// Слой 4
	this.instance_8 = new lib.briz1_2();
	this.instance_8.setTransform(133.6,-56,0.219,0.238,-6.7);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(4).to({_off:false},0).to({scaleX:0.32,scaleY:0.59,x:127.6,y:-23},5).wait(63));

	// Слой 19
	this.instance_9 = new lib.lokon_straight2();
	this.instance_9.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(72));

	// Слой 23
	this.instance_10 = new lib.lokon_straight2();
	this.instance_10.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(72));

	// Слой 22
	this.instance_11 = new lib.rapunzel_fringle4();
	this.instance_11.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(72));

	// Слой 7
	this.instance_12 = new lib.head1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_13 = new lib.body4_2_img();
	this.instance_13.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(72));

	// Слой 20
	this.instance_14 = new lib.lokon_straight2();
	this.instance_14.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(72));

	// Слой 21
	this.instance_15 = new lib.lokon_straight2();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(72));

	// Слой 25
	this.instance_16 = new lib.lokon_straight2();
	this.instance_16.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(72));

	// Слой 24
	this.instance_17 = new lib.lokon_straight2();
	this.instance_17.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(72));

	// Слой 3
	this.instance_18 = new lib.color2();
	this.instance_18.setTransform(220.2,-2.8,0.688,0.688,0,-13.2,166.8);
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(15).to({_off:false},0).to({x:127.2,y:85.1},8).to({x:-287.8,y:52.9},22).to({rotation:13.2,skewX:0,skewY:0,x:-317.8,y:-21.1},1).to({_off:true},1).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-441.6,-409.8,804.2,741.2), new cjs.Rectangle(-437.5,-409.8,800,741.2)];


(lib.pricheska15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.color2();
	this.instance.setTransform(223.3,-2.8,0.688,0.688,0,-13.2,166.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.brush2();
	this.instance_1.setTransform(67.9,75.6,0.6,0.6,0,0.5,-179.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(226.6,120.9,1,1,6.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(211.1,111);

	this.instance_4 = new lib.ployka();
	this.instance_4.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 19
	this.instance_6 = new lib.lokon_straight2();
	this.instance_6.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 23
	this.instance_7 = new lib.lokon_straight2();
	this.instance_7.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 22
	this.instance_8 = new lib.rapunzel_fringle4();
	this.instance_8.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 7
	this.instance_9 = new lib.head1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_10 = new lib.body4_2_img();
	this.instance_10.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 20
	this.instance_11 = new lib.lokon_straight2();
	this.instance_11.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 21
	this.instance_12 = new lib.lokon_straight2();
	this.instance_12.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 25
	this.instance_13 = new lib.lokon_straight2();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 24
	this.instance_14 = new lib.lokon_straight2();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect];


(lib.pricheska14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 2
	this.instance = new lib.color2();
	this.instance.setTransform(129.1,51,0.688,0.688,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewX:-13.2,skewY:166.8,x:223.3,y:-2.8},9).wait(1));

	// Слой 10
	this.instance_1 = new lib.brush2();
	this.instance_1.setTransform(67.9,75.6,0.6,0.6,0,0.5,-179.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(226.6,120.9,1,1,6.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(211.1,111);

	this.instance_4 = new lib.ployka();
	this.instance_4.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 19
	this.instance_6 = new lib.lokon_straight2();
	this.instance_6.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 23
	this.instance_7 = new lib.lokon_straight2();
	this.instance_7.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 22
	this.instance_8 = new lib.rapunzel_fringle4();
	this.instance_8.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 7
	this.instance_9 = new lib.head1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_10 = new lib.body4_2_img();
	this.instance_10.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 20
	this.instance_11 = new lib.lokon_straight2();
	this.instance_11.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 21
	this.instance_12 = new lib.lokon_straight2();
	this.instance_12.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 25
	this.instance_13 = new lib.lokon_straight2();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

	// Слой 24
	this.instance_14 = new lib.lokon_straight2();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.brush2();
	this.instance.setTransform(67.9,75.6,0.6,0.6,0,0.5,-179.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(211.1,111);

	this.instance_3 = new lib.color2();
	this.instance_3.setTransform(129.1,51,0.688,0.688);

	this.instance_4 = new lib.ployka();
	this.instance_4.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 19
	this.instance_6 = new lib.lokon_straight2();
	this.instance_6.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 23
	this.instance_7 = new lib.lokon_straight2();
	this.instance_7.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 22
	this.instance_8 = new lib.rapunzel_fringle4();
	this.instance_8.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 7
	this.instance_9 = new lib.head1_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_10 = new lib.body4_2_img();
	this.instance_10.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 20
	this.instance_11 = new lib.lokon_straight2();
	this.instance_11.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 21
	this.instance_12 = new lib.lokon_straight2();
	this.instance_12.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 25
	this.instance_13 = new lib.lokon_straight2();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 24
	this.instance_14 = new lib.lokon_straight2();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect];


(lib.pricheska12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_176 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(176).call(this.frame_176).wait(1));

	// Слой 2
	this.instance = new lib.brush2();
	this.instance.setTransform(63.9,24.6,0.6,0.6,0,-126.5,53.5);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(169).to({_off:false},0).to({skewX:0.5,skewY:180.5,x:67.9,y:75.6},7).wait(1));

	// Слой 10
	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(211.1,111);

	this.instance_3 = new lib.color2();
	this.instance_3.setTransform(129.1,51,0.688,0.688);

	this.instance_4 = new lib.ployka();
	this.instance_4.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(177));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(177));

	// Слой 18
	this.instance_6 = new lib.brush2();
	this.instance_6.setTransform(-290.5,-94.3,0.6,0.6,126.5);

	this.instance_7 = new lib.brush3();
	this.instance_7.setTransform(-238.2,27.2,0.6,0.6,126.5);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({x:-240.6,y:-4.3},4).to({x:-222.2,y:-266.8},13).to({_off:true,x:-238.2,y:27.2},12).wait(130).to({_off:false,rotation:0,skewX:-126.5,skewY:53.5,x:63.9,y:24.6},10).to({_off:true},1).wait(7));
	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(17).to({_off:false},12).to({x:-201.2,y:-87.8},10).to({x:-195.2,y:29.2},9).to({x:-160.2,y:-16.8},10).to({x:-271.2,y:-186.7},3).to({x:-181.2,y:-363.8},4).to({x:-88.2,y:-400.8},8).to({x:13.8,y:-358.8},9).to({x:-78.2,y:-395.8},10).to({x:-178.2,y:-353.8},9).to({x:30.8,y:-335.8},5).to({rotation:0,skewX:-126.5,skewY:53.5,x:107.8,y:-337.8},1).to({x:179.8,y:24.6},13).to({x:119,y:-292.8},13).to({x:114,y:-44.8},7).to({x:97,y:1.6},6).to({x:85,y:-11.8},13).to({_off:true,x:63.9,y:24.6},10).wait(8));

	// Слой 11
	this.instance_8 = new lib.briz1_1();
	this.instance_8.setTransform(95.6,-16.6,0.59,0.59);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120).to({alpha:0.012},29).to({_off:true},1).wait(27));

	// Слой 9
	this.instance_9 = new lib.briz1_1();
	this.instance_9.setTransform(28.5,-352.6,0.59,0.37,0,49.9,-130.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(73).to({alpha:0.012},30).to({_off:true},1).wait(73));

	// Слой 4
	this.instance_10 = new lib.briz1_1();
	this.instance_10.setTransform(-129.4,-346.6,0.59,0.37,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(73).to({alpha:0.012},30).to({_off:true},1).wait(73));

	// Слой 3
	this.instance_11 = new lib.briz1_1();
	this.instance_11.setTransform(-190.4,-25.6,0.59,0.59);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(4).to({alpha:0.012},25).to({_off:true},1).wait(147));

	// Слой 19
	this.instance_12 = new lib.lokon_straight2();
	this.instance_12.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);
	this.instance_12.alpha = 0.012;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(18).to({_off:false},0).to({alpha:1},21).wait(138));

	// Слой 6
	this.instance_13 = new lib.lokon_straight1_rap();
	this.instance_13.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(39).to({alpha:0.012},8).to({_off:true},1).wait(129));

	// Слой 23
	this.instance_14 = new lib.lokon_straight2();
	this.instance_14.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);
	this.instance_14.alpha = 0.012;
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(117).to({_off:false},0).to({alpha:1},10).wait(50));

	// Слой 5
	this.instance_15 = new lib.lokon_straight1_rap();
	this.instance_15.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(127).to({alpha:0.012},8).to({_off:true},1).wait(41));

	// Слой 22
	this.instance_16 = new lib.rapunzel_fringle4();
	this.instance_16.setTransform(-46.6,-274.4);
	this.instance_16.alpha = 0.012;
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(70).to({_off:false},0).to({alpha:1},19).wait(88));

	// Слой 13
	this.instance_17 = new lib.rapunzel_fringle3();
	this.instance_17.setTransform(-46.6,-274.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(89).to({alpha:0.012},14).to({_off:true},1).wait(73));

	// Слой 7
	this.instance_18 = new lib.head1_img();
	this.instance_18.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_19 = new lib.body4_2_img();
	this.instance_19.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18}]}).wait(177));

	// Слой 20
	this.instance_20 = new lib.lokon_straight2();
	this.instance_20.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);
	this.instance_20.alpha = 0.012;
	this.instance_20._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(40).to({_off:false},0).to({alpha:1},13).wait(124));

	// Слой 15
	this.instance_21 = new lib.lokon_straight1_rap();
	this.instance_21.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(53).to({alpha:0.012},9).to({_off:true},1).wait(114));

	// Слой 21
	this.instance_22 = new lib.lokon_straight2();
	this.instance_22.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);
	this.instance_22.alpha = 0.012;
	this.instance_22._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(53).to({_off:false},0).to({alpha:1},6).wait(118));

	// Слой 16
	this.instance_23 = new lib.lokon_straight1_rap();
	this.instance_23.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(59).to({alpha:0.012},3).to({_off:true},1).wait(114));

	// Слой 25
	this.instance_24 = new lib.lokon_straight2();
	this.instance_24.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);
	this.instance_24.alpha = 0.012;
	this.instance_24._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(141).to({_off:false},0).to({alpha:1},6).wait(30));

	// Слой 17
	this.instance_25 = new lib.lokon_straight1_rap();
	this.instance_25.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(147).to({alpha:0.012},5).to({_off:true},1).wait(24));

	// Слой 24
	this.instance_26 = new lib.lokon_straight2();
	this.instance_26.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);
	this.instance_26.alpha = 0.012;
	this.instance_26._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(135).to({_off:false},0).to({alpha:1},9).wait(33));

	// Слой 8
	this.instance_27 = new lib.lokon_straight1_rap();
	this.instance_27.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(144).to({alpha:0.012},8).to({_off:true},1).wait(24));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.6,800,753);
p.frameBounds = [rect, rect=new cjs.Rectangle(-437.5,-421.4,800,752.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-422,800,753.3), new cjs.Rectangle(-437.5,-426.5,800,757.9), new cjs.Rectangle(-437.5,-431.2,800,762.5), new cjs.Rectangle(-437.5,-435.8,800,767.1), new cjs.Rectangle(-437.5,-440.4,800,771.8), new cjs.Rectangle(-437.5,-445,800,776.4), new cjs.Rectangle(-437.5,-449.7,800,781), new cjs.Rectangle(-437.5,-454.3,800,785.6), new cjs.Rectangle(-437.5,-459,800,790.3), new cjs.Rectangle(-437.5,-454.3,800,785.7), new cjs.Rectangle(-437.5,-449.6,800,781), new cjs.Rectangle(-437.5,-445,800,776.3), new cjs.Rectangle(-437.5,-440.3,800,771.7), new cjs.Rectangle(-437.5,-435.6,800,767), new cjs.Rectangle(-437.5,-431,800,762.3), new cjs.Rectangle(-437.5,-426.3,800,757.7), new cjs.Rectangle(-437.5,-421.6,800,753), rect=new cjs.Rectangle(-437.5,-421.4,800,752.8), rect, new cjs.Rectangle(-437.5,-424.3,800,755.7), new cjs.Rectangle(-437.5,-428,800,759.4), new cjs.Rectangle(-437.5,-431.7,800,763.1), new cjs.Rectangle(-437.5,-435.4,800,766.8), new cjs.Rectangle(-437.5,-439.1,800,770.5), new cjs.Rectangle(-437.5,-442.8,800,774.2), new cjs.Rectangle(-437.5,-446.5,800,777.9), new cjs.Rectangle(-437.5,-450.2,800,781.6), new cjs.Rectangle(-437.5,-454,800,785.3), new cjs.Rectangle(-437.5,-449.3,800,780.6), new cjs.Rectangle(-437.5,-444.6,800,775.9), new cjs.Rectangle(-437.5,-439.9,800,771.3), new cjs.Rectangle(-437.5,-435.3,800,766.6), new cjs.Rectangle(-437.5,-430.6,800,761.9), new cjs.Rectangle(-437.5,-425.9,800,757.3), rect=new cjs.Rectangle(-437.5,-421.4,800,752.8), rect, rect, rect, new cjs.Rectangle(-437.5,-421.6,800,752.9), rect=new cjs.Rectangle(-437.5,-409.8,800,741.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska11_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 18
	this.instance = new lib.brush2();
	this.instance.setTransform(79.4,92.7,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(211.1,111);

	this.instance_3 = new lib.color2();
	this.instance_3.setTransform(129.1,51,0.688,0.688);

	this.instance_4 = new lib.ployka();
	this.instance_4.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.briz1_1();
	this.instance_6.setTransform(95.6,-16.6,0.59,0.59);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 9
	this.instance_7 = new lib.briz1_1();
	this.instance_7.setTransform(28.5,-352.6,0.59,0.37,0,49.9,-130.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 4
	this.instance_8 = new lib.briz1_1();
	this.instance_8.setTransform(-129.4,-346.6,0.59,0.37,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 3
	this.instance_9 = new lib.briz1_1();
	this.instance_9.setTransform(-190.4,-25.6,0.59,0.59);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 6
	this.instance_10 = new lib.lokon_straight1_rap();
	this.instance_10.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// Слой 5
	this.instance_11 = new lib.lokon_straight1_rap();
	this.instance_11.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// Слой 13
	this.instance_12 = new lib.rapunzel_fringle3_img();
	this.instance_12.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 7
	this.instance_13 = new lib.head1_img();
	this.instance_13.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_14 = new lib.body4_2_img();
	this.instance_14.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(1));

	// Слой 15
	this.instance_15 = new lib.lokon_straight1_rap();
	this.instance_15.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

	// Слой 16
	this.instance_16 = new lib.lokon_straight1_rap();
	this.instance_16.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1));

	// Слой 17
	this.instance_17 = new lib.lokon_straight1_rap();
	this.instance_17.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(1));

	// Слой 8
	this.instance_18 = new lib.lokon_straight1_rap();
	this.instance_18.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.6,800,753);
p.frameBounds = [rect];


(lib.pricheska11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 18
	this.instance = new lib.brush2();
	this.instance.setTransform(79.4,92.7,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:126.5,x:-290.5,y:-94.3},9).wait(1));

	// Слой 10
	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(211.1,111);

	this.instance_3 = new lib.color2();
	this.instance_3.setTransform(129.1,51,0.688,0.688);

	this.instance_4 = new lib.ployka();
	this.instance_4.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 11
	this.instance_6 = new lib.briz1_1();
	this.instance_6.setTransform(95.6,-16.6,0.59,0.59);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 9
	this.instance_7 = new lib.briz1_1();
	this.instance_7.setTransform(28.5,-352.6,0.59,0.37,0,49.9,-130.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 4
	this.instance_8 = new lib.briz1_1();
	this.instance_8.setTransform(-129.4,-346.6,0.59,0.37,-49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 3
	this.instance_9 = new lib.briz1_1();
	this.instance_9.setTransform(-190.4,-25.6,0.59,0.59);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 6
	this.instance_10 = new lib.lokon_straight1_rap();
	this.instance_10.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 5
	this.instance_11 = new lib.lokon_straight1_rap();
	this.instance_11.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 13
	this.instance_12 = new lib.rapunzel_fringle3_img();
	this.instance_12.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 7
	this.instance_13 = new lib.head1_img();
	this.instance_13.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_14 = new lib.body4_2_img();
	this.instance_14.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(10));

	// Слой 15
	this.instance_15 = new lib.lokon_straight1_rap();
	this.instance_15.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(10));

	// Слой 16
	this.instance_16 = new lib.lokon_straight1_rap();
	this.instance_16.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(10));

	// Слой 17
	this.instance_17 = new lib.lokon_straight1_rap();
	this.instance_17.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(10));

	// Слой 8
	this.instance_18 = new lib.lokon_straight1_rap();
	this.instance_18.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-421.6,800,753);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 2
	this.instance = new lib.color1();
	this.instance.setTransform(-311,-55.4,0.688,0.688,15.7);

	this.instance_1 = new lib.color1_1();
	this.instance_1.setTransform(-291,-31,0.688,0.688,15.7);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,x:-291,y:-31},6).to({_off:false},3).to({_off:true,x:-236.1,y:-319},9).to({_off:false},4).to({x:-57.1,y:-452},6).to({x:161.8,y:-319},8).to({rotation:0,skewX:-15.7,skewY:164.3},1).to({_off:true},3).to({_off:false},4).to({_off:true,x:224.8,y:-31},12).to({_off:false},3).to({x:312,y:-232,alpha:0.012},9).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},6).to({_off:true},3).to({_off:false,x:-236.1,y:-319},9).to({_off:true},4).wait(15).to({_off:false,rotation:0,skewX:-15.7,skewY:164.3,x:161.8},3).to({_off:true},4).to({_off:false,x:224.8,y:-31},12).to({_off:true},3).wait(11));

	// Слой 10
	this.instance_2 = new lib.brush2();
	this.instance_2.setTransform(79.4,92.7,0.6,0.6);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(226.6,120.9,1,1,6.5);

	this.instance_4 = new lib.zakolka();
	this.instance_4.setTransform(211.1,111);

	this.instance_5 = new lib.color2();
	this.instance_5.setTransform(129.1,51,0.688,0.688);

	this.instance_6 = new lib.ployka();
	this.instance_6.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(70));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(70));

	// Слой 11
	this.instance_8 = new lib.briz1_1();
	this.instance_8.setTransform(162.6,-83.6,0.21,0.21);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(56).to({_off:false},0).to({scaleX:0.59,scaleY:0.59,x:95.6,y:-16.6},3).wait(11));

	// Слой 9
	this.instance_9 = new lib.briz1_1();
	this.instance_9.setTransform(96.5,-371,0.225,0.217,0,49.9,-130.1);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(40).to({_off:false},0).to({scaleX:0.59,scaleY:0.37,x:28.5,y:-352.6},4).wait(26));

	// Слой 4
	this.instance_10 = new lib.briz1_1();
	this.instance_10.setTransform(-172.4,-369.4,0.276,0.253,-49.9);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(18).to({_off:false},0).to({scaleX:0.59,scaleY:0.37,x:-129.4,y:-346.6},4).wait(48));

	// Слой 3
	this.instance_11 = new lib.briz1_1();
	this.instance_11.setTransform(-221.4,-80.6,0.28,0.28);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(6).to({_off:false},0).to({scaleX:0.59,scaleY:0.59,x:-190.4,y:-25.6},3).wait(61));

	// Слой 6
	this.instance_12 = new lib.lokon_straight1_rap();
	this.instance_12.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(70));

	// Слой 5
	this.instance_13 = new lib.lokon_straight1_rap();
	this.instance_13.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(70));

	// Слой 13
	this.instance_14 = new lib.rapunzel_fringle3_img();
	this.instance_14.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(70));

	// Слой 7
	this.instance_15 = new lib.head1_img();
	this.instance_15.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_16 = new lib.body4_2_img();
	this.instance_16.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15}]}).wait(70));

	// Слой 15
	this.instance_17 = new lib.lokon_straight1_rap();
	this.instance_17.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(70));

	// Слой 16
	this.instance_18 = new lib.lokon_straight1_rap();
	this.instance_18.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(70));

	// Слой 17
	this.instance_19 = new lib.lokon_straight1_rap();
	this.instance_19.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(70));

	// Слой 8
	this.instance_20 = new lib.lokon_straight1_rap();
	this.instance_20.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(70));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-411.1,800,742.5), new cjs.Rectangle(-437.5,-413.3,800,744.7), new cjs.Rectangle(-437.5,-415.6,800,747), new cjs.Rectangle(-437.5,-431.8,800,763.2), new cjs.Rectangle(-437.5,-454,800,785.4), new cjs.Rectangle(-437.5,-476.2,800,807.6), new cjs.Rectangle(-437.5,-498.3,800,829.7), new cjs.Rectangle(-437.5,-520.5,800,851.9), new cjs.Rectangle(-437.5,-542.8,800,874.2), new cjs.Rectangle(-437.5,-526.1,800,857.5), new cjs.Rectangle(-437.5,-509.5,800,840.9), new cjs.Rectangle(-437.5,-492.8,800,824.2), new cjs.Rectangle(-437.5,-476.2,800,807.6), new cjs.Rectangle(-437.5,-459.6,800,791), new cjs.Rectangle(-437.5,-443,800,774.4), new cjs.Rectangle(-437.5,-426.3,800,757.7), rect=new cjs.Rectangle(-437.5,-415.6,800,747), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-416.7,800,748.1), rect=new cjs.Rectangle(-437.5,-421.6,800,753), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-421.6,805.5,753), new cjs.Rectangle(-437.5,-421.6,800,753)];


(lib.pricheska9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.color1();
	this.instance.setTransform(-311,-55.4,0.688,0.688,15.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.brush2();
	this.instance_1.setTransform(79.4,92.7,0.6,0.6);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(226.6,120.9,1,1,6.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(211.1,111);

	this.instance_4 = new lib.color2();
	this.instance_4.setTransform(129.1,51,0.688,0.688);

	this.instance_5 = new lib.ployka();
	this.instance_5.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 6
	this.instance_7 = new lib.lokon_straight1_rap();
	this.instance_7.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 5
	this.instance_8 = new lib.lokon_straight1_rap();
	this.instance_8.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 13
	this.instance_9 = new lib.rapunzel_fringle3_img();
	this.instance_9.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 7
	this.instance_10 = new lib.head1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_11 = new lib.body4_2_img();
	this.instance_11.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(1));

	// Слой 15
	this.instance_12 = new lib.lokon_straight1_rap();
	this.instance_12.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 16
	this.instance_13 = new lib.lokon_straight1_rap();
	this.instance_13.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 17
	this.instance_14 = new lib.lokon_straight1_rap();
	this.instance_14.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 8
	this.instance_15 = new lib.lokon_straight1_rap();
	this.instance_15.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect];


(lib.pricheska8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 2
	this.instance = new lib.color1();
	this.instance.setTransform(44.9,51,0.688,0.688);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-45.1,y:104},4).to({rotation:15.7,x:-311,y:-55.4},5).wait(1));

	// Слой 10
	this.instance_1 = new lib.brush2();
	this.instance_1.setTransform(79.4,92.7,0.6,0.6);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(226.6,120.9,1,1,6.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(211.1,111);

	this.instance_4 = new lib.color2();
	this.instance_4.setTransform(129.1,51,0.688,0.688);

	this.instance_5 = new lib.ployka();
	this.instance_5.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 6
	this.instance_7 = new lib.lokon_straight1_rap();
	this.instance_7.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 5
	this.instance_8 = new lib.lokon_straight1_rap();
	this.instance_8.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 13
	this.instance_9 = new lib.rapunzel_fringle3_img();
	this.instance_9.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 7
	this.instance_10 = new lib.head1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_11 = new lib.body4_2_img();
	this.instance_11.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 15
	this.instance_12 = new lib.lokon_straight1_rap();
	this.instance_12.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 16
	this.instance_13 = new lib.lokon_straight1_rap();
	this.instance_13.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

	// Слой 17
	this.instance_14 = new lib.lokon_straight1_rap();
	this.instance_14.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

	// Слой 8
	this.instance_15 = new lib.lokon_straight1_rap();
	this.instance_15.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.brush2();
	this.instance.setTransform(79.4,92.7,0.6,0.6);

	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(211.1,111);

	this.instance_3 = new lib.color2();
	this.instance_3.setTransform(129.1,51,0.688,0.688);

	this.instance_4 = new lib.color1();
	this.instance_4.setTransform(44.9,51,0.688,0.688);

	this.instance_5 = new lib.ployka();
	this.instance_5.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_6 = new lib.table_img();
	this.instance_6.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 6
	this.instance_7 = new lib.lokon_straight1_rap();
	this.instance_7.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 5
	this.instance_8 = new lib.lokon_straight1_rap();
	this.instance_8.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 13
	this.instance_9 = new lib.rapunzel_fringle3_img();
	this.instance_9.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Слой 7
	this.instance_10 = new lib.head1_img();
	this.instance_10.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_11 = new lib.body4_2_img();
	this.instance_11.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(1));

	// Слой 15
	this.instance_12 = new lib.lokon_straight1_rap();
	this.instance_12.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// Слой 16
	this.instance_13 = new lib.lokon_straight1_rap();
	this.instance_13.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 17
	this.instance_14 = new lib.lokon_straight1_rap();
	this.instance_14.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 8
	this.instance_15 = new lib.lokon_straight1_rap();
	this.instance_15.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,741.2);
p.frameBounds = [rect];


(lib.pricheska6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_111 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(111).call(this.frame_111).wait(1));

	// Слой 10
	this.instance = new lib.brush2();
	this.instance.setTransform(79.4,92.7,0.6,0.6);

	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(211.1,111);

	this.instance_3 = new lib.color2();
	this.instance_3.setTransform(129.1,51,0.688,0.688);

	this.instance_4 = new lib.color1();
	this.instance_4.setTransform(44.9,51,0.688,0.688);

	this.instance_5 = new lib.ployka();
	this.instance_5.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(112));

	// Слой 3
	this.instance_6 = new lib.brush();
	this.instance_6.setTransform(-306.8,-252,0.56,0.56,64.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({rotation:0,skewX:-64.6,skewY:115.4},1).to({x:-34.8,y:-423},3).to({skewX:-66.9,skewY:113.1,x:171.3,y:-272.5},4).to({skewX:-89.6,skewY:90.4,x:195.3,y:20.7},18).to({skewX:-61.9,skewY:118.1,x:204.7,y:-220.3},7).to({_off:true},1).wait(78));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(112));

	// Слой 6
	this.instance_8 = new lib.lokon_straight1_rap();
	this.instance_8.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(112));

	// Слой 5
	this.instance_9 = new lib.lokon_straight1_rap();
	this.instance_9.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);
	this.instance_9.alpha = 0.012;
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(11).to({_off:false},0).to({alpha:1},13).wait(88));

	// Слой 4
	this.instance_10 = new lib.lokon_curl_rap();
	this.instance_10.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(16).to({alpha:0.012},10).to({_off:true},1).wait(85));

	// Слой 13
	this.instance_11 = new lib.rapunzel_fringle3_img();
	this.instance_11.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(112));

	// Слой 7
	this.instance_12 = new lib.head1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_13 = new lib.body4_2_img();
	this.instance_13.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(112));

	// Слой 15
	this.instance_14 = new lib.lokon_straight1_rap();
	this.instance_14.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(112));

	// Слой 16
	this.instance_15 = new lib.lokon_straight1_rap();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(112));

	// Слой 17
	this.instance_16 = new lib.lokon_straight1_rap();
	this.instance_16.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);
	this.instance_16.alpha = 0.012;
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(73).to({_off:false},0).to({alpha:1},17).wait(22));

	// Слой 11
	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(83).to({alpha:0.012},14).to({_off:true},1).wait(14));

	// Слой 8
	this.instance_18 = new lib.lokon_straight1_rap();
	this.instance_18.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);
	this.instance_18.alpha = 0.012;
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(40).to({_off:false},0).to({alpha:1},18).wait(54));

	// Слой 9
	this.instance_19 = new lib.lokon_curl_rap();
	this.instance_19.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(46).to({alpha:0.012},18).to({_off:true},1).wait(47));

	// Слой 2
	this.instance_20 = new lib.brush();
	this.instance_20.setTransform(204.7,-220.3,0.56,0.56,0,-61.9,118.1);
	this.instance_20._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(34).to({_off:false},0).to({skewX:-73.1,skewY:106.9,x:153.7,y:-235.3},5).to({skewX:-91.3,skewY:88.7,x:154.5,y:47.7},25).to({skewX:-80.1,skewY:99.9,x:99,y:-219.3},11).to({x:93,y:66.9},22).to({skewX:-26.7,skewY:153.3,x:239.5,y:-126,alpha:0.012},13).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect=new cjs.Rectangle(-437.5,-409.8,800,735), rect, new cjs.Rectangle(-437.5,-423.4,800,748.6), new cjs.Rectangle(-437.5,-480.5,800,805.7), new cjs.Rectangle(-437.5,-442,800,767.1), rect=new cjs.Rectangle(-437.5,-409.8,800,735), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-437.5,-409.8,800,737.8), rect=new cjs.Rectangle(-437.5,-409.8,800,737.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-437.5,-409.8,800,737.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-437.5,-409.8,800,741.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.brush();
	this.instance.setTransform(-306.8,-252,0.56,0.56,64.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.brush2();
	this.instance_1.setTransform(79.4,92.7,0.6,0.6);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(226.6,120.9,1,1,6.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(211.1,111);

	this.instance_4 = new lib.color2();
	this.instance_4.setTransform(129.1,51,0.688,0.688);

	this.instance_5 = new lib.color1();
	this.instance_5.setTransform(44.9,51,0.688,0.688);

	this.instance_6 = new lib.ployka();
	this.instance_6.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 6
	this.instance_8 = new lib.lokon_straight1_rap();
	this.instance_8.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 13
	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.instance_10 = new lib.rapunzel_fringle3_img();
	this.instance_10.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 7
	this.instance_11 = new lib.head1_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_12 = new lib.body4_2_img();
	this.instance_12.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(1));

	// Слой 15
	this.instance_13 = new lib.lokon_straight1_rap();
	this.instance_13.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// Слой 16
	this.instance_14 = new lib.lokon_straight1_rap();
	this.instance_14.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 11
	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

	// Слой 9
	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.pricheska4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_93 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(93).call(this.frame_93).wait(1));

	// Слой 3
	this.instance = new lib.brush();
	this.instance.setTransform(-308.8,-254,0.56,0.56,67.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:97.9,x:-266.8,y:-294},4).to({x:-296.8,y:-5.5},18).to({rotation:73.9,x:-301.8,y:-255.5},6).to({_off:true},1).wait(64).to({_off:false,rotation:64.6,x:-306.8,y:-252},0).wait(1));

	// Слой 10
	this.instance_1 = new lib.brush2();
	this.instance_1.setTransform(79.4,92.7,0.6,0.6);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(226.6,120.9,1,1,6.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(211.1,111);

	this.instance_4 = new lib.color2();
	this.instance_4.setTransform(129.1,51,0.688,0.688);

	this.instance_5 = new lib.color1();
	this.instance_5.setTransform(44.9,51,0.688,0.688);

	this.instance_6 = new lib.ployka();
	this.instance_6.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(94));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(94));

	// Слой 6
	this.instance_8 = new lib.lokon_straight1_rap();
	this.instance_8.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10).to({_off:false},0).to({alpha:1},12).wait(72));

	// Слой 5
	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(14).to({alpha:0.012},8).to({_off:true},1).wait(71));

	// Слой 13
	this.instance_10 = new lib.lokon_curl_rap();
	this.instance_10.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.instance_11 = new lib.rapunzel_fringle3_img();
	this.instance_11.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(94));

	// Слой 7
	this.instance_12 = new lib.head1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_13 = new lib.body4_2_img();
	this.instance_13.setTransform(-298.1,-59.9,3.474,3.474);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(94));

	// Слой 15
	this.instance_14 = new lib.lokon_straight1_rap();
	this.instance_14.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);
	this.instance_14.alpha = 0.012;
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(33).to({_off:false},0).to({alpha:1},15).wait(46));

	// Слой 2
	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(33).to({alpha:0.012},17).to({_off:true},1).wait(43));

	// Слой 16
	this.instance_16 = new lib.lokon_straight1_rap();
	this.instance_16.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);
	this.instance_16.alpha = 0.012;
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(58).to({_off:false},0).to({alpha:1},20).wait(16));

	// Слой 8
	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(58).to({alpha:0.012},25).to({_off:true},1).wait(10));

	// Слой 11
	this.instance_18 = new lib.lokon_curl_rap();
	this.instance_18.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(94));

	// Слой 9
	this.instance_19 = new lib.lokon_curl_rap();
	this.instance_19.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(94));

	// Слой 4
	this.instance_20 = new lib.brush();
	this.instance_20.setTransform(-301.8,-255.5,0.56,0.56,73.9);
	this.instance_20._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(29).to({_off:false},0).to({rotation:103.8,x:-228.8,y:-251},4).to({x:-278.8,y:58},16).to({rotation:93.9,x:-199.8,y:-204},9).to({x:-207.8,y:62},25).to({rotation:64.6,x:-306.8,y:-252},9).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.brush();
	this.instance.setTransform(-308.8,-254,0.56,0.56,67.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.brush2();
	this.instance_1.setTransform(79.4,92.7,0.6,0.6);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(226.6,120.9,1,1,6.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(211.1,111);

	this.instance_4 = new lib.color2();
	this.instance_4.setTransform(129.1,51,0.688,0.688);

	this.instance_5 = new lib.color1();
	this.instance_5.setTransform(44.9,51,0.688,0.688);

	this.instance_6 = new lib.ployka();
	this.instance_6.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 13
	this.instance_8 = new lib.lokon_curl_rap();
	this.instance_8.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.instance_10 = new lib.rapunzel_fringle3_img();
	this.instance_10.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(1));

	// Слой 2
	this.instance_11 = new lib.head1_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_12 = new lib.body4_2_img();
	this.instance_12.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_13 = new lib.lokon_curl_rap();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.pricheska2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 3
	this.instance = new lib.brush();
	this.instance.setTransform(-253.8,107.9,0.56,0.56,-74.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:67.7,x:-308.8,y:-254},9).wait(1));

	// Слой 10
	this.instance_1 = new lib.brush2();
	this.instance_1.setTransform(79.4,92.7,0.6,0.6);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(226.6,120.9,1,1,6.5);

	this.instance_3 = new lib.zakolka();
	this.instance_3.setTransform(211.1,111);

	this.instance_4 = new lib.color2();
	this.instance_4.setTransform(129.1,51,0.688,0.688);

	this.instance_5 = new lib.color1();
	this.instance_5.setTransform(44.9,51,0.688,0.688);

	this.instance_6 = new lib.ployka();
	this.instance_6.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 13
	this.instance_8 = new lib.lokon_curl_rap();
	this.instance_8.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.instance_10 = new lib.rapunzel_fringle3_img();
	this.instance_10.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 2
	this.instance_11 = new lib.head1_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_12 = new lib.body4_2_img();
	this.instance_12.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_13 = new lib.lokon_curl_rap();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pricheska1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.brush2();
	this.instance.setTransform(79.4,92.7,0.6,0.6);

	this.instance_1 = new lib.zakolka();
	this.instance_1.setTransform(226.6,120.9,1,1,6.5);

	this.instance_2 = new lib.zakolka();
	this.instance_2.setTransform(211.1,111);

	this.instance_3 = new lib.color2();
	this.instance_3.setTransform(129.1,51,0.688,0.688);

	this.instance_4 = new lib.color1();
	this.instance_4.setTransform(44.9,51,0.688,0.688);

	this.instance_5 = new lib.ployka();
	this.instance_5.setTransform(-111.3,112.5,0.781,0.781,-73.1);

	this.instance_6 = new lib.brush();
	this.instance_6.setTransform(-253.8,107.9,0.56,0.56,-74.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 13
	this.instance_8 = new lib.lokon_curl_rap();
	this.instance_8.setTransform(81.7,-265.9,0.752,0.887,0,-9.5,170.5,10,-212);

	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(-181.4,-267.1,0.663,0.888,8.7,0,0,9.8,-212);

	this.instance_10 = new lib.rapunzel_fringle3_img();
	this.instance_10.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(1));

	// Слой 2
	this.instance_11 = new lib.head1_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_12 = new lib.body4_2_img();
	this.instance_12.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_13 = new lib.lokon_curl_rap();
	this.instance_13.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.pipetka3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_16 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(16).call(this.frame_16).wait(1));

	// Слой 2
	this.instance = new lib.pipetka_img();
	this.instance.setTransform(-39.7,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(17));

	// Слой 4
	this.instance_1 = new lib.kapla();
	this.instance_1.setTransform(-1.2,138.5,0.414,0.414);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:0.6,y:180.9},5).to({rotation:21.4,x:-5.1,y:211.1},5).to({x:-8.3,y:223.5,alpha:0.012},5).to({_off:true},1).wait(1));

	// Слой 3
	this.instance_2 = new lib.kapla();
	this.instance_2.setTransform(-1.2,175.4,0.414,0.414);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:21.4,x:-5.1,y:211.1},5).to({x:-8.3,y:223.5,alpha:0.012},5).to({_off:true},1).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.7,-58,77,259);
p.frameBounds = [rect, new cjs.Rectangle(-39.7,-58,77,261.4), new cjs.Rectangle(-39.7,-58,77,269), new cjs.Rectangle(-39.7,-58,77,276.7), new cjs.Rectangle(-39.7,-58,77,284.1), new cjs.Rectangle(-39.7,-58,77,291.6), new cjs.Rectangle(-39.7,-58,77,294), new cjs.Rectangle(-39.7,-58,77,296.5), new cjs.Rectangle(-39.7,-58,77,299), new cjs.Rectangle(-39.7,-58,77,301.4), new cjs.Rectangle(-39.7,-58,77,304), new cjs.Rectangle(-39.7,-58,77,294), new cjs.Rectangle(-39.7,-58,77,296.5), new cjs.Rectangle(-39.7,-58,77,299), new cjs.Rectangle(-39.7,-58,77,301.4), new cjs.Rectangle(-39.7,-58,77,304), new cjs.Rectangle(-39.7,-58,77,259)];


(lib.pipetka2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.pipetka_img();
	this.instance.setTransform(-39.7,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.kapla();
	this.instance_1.setTransform(-1.2,138.5,0.414,0.414);

	this.instance_2 = new lib.kapla();
	this.instance_2.setTransform(-1.2,175.4,0.414,0.414);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.7,-58,77,259);
p.frameBounds = [rect];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ApAECIiygXQA3jcg3j5ICogIIAokCIUVH0I0JH1g");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},20).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ah2IwQgngnAAg3QAAg3AngoIFylzIlylyQgngnAAg4QAAg3AngnQAngoA3AAQA2AAAnAoIHTHSQAnAoAAA1QAAA3gnAnInTHSQgnAog2AAQg3AAgngogAoXFvQgngnAAg4QAAg3AngnICyiyIiyixQgngnAAg3QAAg3AngoQAngnA4AAQA3AAAnAnIERERQAnAoAAA1QAAA3gnAnIkRERQgnAng3AAQg4AAgngng");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},30).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(110));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(110));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.location_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.location_1_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.398},29).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-125,460,250);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.location_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.location_1_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.398},29).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-105,280,210);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.location_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.location_1_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.398},29).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-145,340,290);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.location_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.location_1_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.398},29).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-120,300,240);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.lips_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.inst2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blesk1();
	this.instance.setTransform(105.4,40.3,0.635,0.635);

	this.instance_1 = new lib.blesk2();
	this.instance_1.setTransform(139.4,28.2,0.635,0.635);

	this.instance_2 = new lib.balsam2();
	this.instance_2.setTransform(28.8,43.7,0.6,0.6);

	this.instance_3 = new lib.ton3();
	this.instance_3.setTransform(218.1,68.4);

	this.instance_4 = new lib.pincet();
	this.instance_4.setTransform(-64.1,66.4,0.471,0.471,71.5);

	this.instance_5 = new lib.podglaz_2();
	this.instance_5.setTransform(-196.3,62.4,0.365,0.365);

	this.instance_6 = new lib.podglaz_1();
	this.instance_6.setTransform(-197.6,62.7,0.365,0.365);

	this.instance_7 = new lib.ton1();
	this.instance_7.setTransform(218.1,-11.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-255.6,-99.1,511.2,198.4);
p.frameBounds = [rect];


(lib.hint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.hint_2_mc();
	this.instance.setTransform(-59.6,-12.6,1,1,-55.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-33.5,x:-36.6,y:-31.6},7).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:65.5,x:46.4,y:-15.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:-33.5,x:-36.6,y:-31.6},8).to({rotation:-55.9,x:-59.6,y:-12.6},7).wait(1));

	// graph
	this.instance_1 = new lib.hint_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120.5,-80,230.5,160);
p.frameBounds = [rect, new cjs.Rectangle(-116.9,-80,226.9,160), new cjs.Rectangle(-113.3,-80,223.3,160), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-110,-83.2,220,163.3), new cjs.Rectangle(-110,-86.5,220,166.5), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-93.5,220,173.6), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-94.5,220,174.6), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-93.9,220,173.9), new cjs.Rectangle(-110,-92.9,220,173), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-93.2,220,173.3), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-94.9,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.7,220,174.8), new cjs.Rectangle(-110,-93.8,220,173.9), new cjs.Rectangle(-110,-92.4,220,172.5), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-87.7,220,167.8), new cjs.Rectangle(-110,-84.8,220,164.8), new cjs.Rectangle(-110,-81.5,220,161.5), rect=new cjs.Rectangle(-110,-80,220,160), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-110,-82.7,220,162.7), new cjs.Rectangle(-110,-85.4,220,165.5), new cjs.Rectangle(-110,-88.1,220,168.1), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-92.7,220,172.8), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-95,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.6,220,174.6), new cjs.Rectangle(-110,-93.4,220,173.5), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-92.8,220,172.8), new cjs.Rectangle(-110,-93.6,220,173.7), new cjs.Rectangle(-110,-94.3,220,174.3), rect=new cjs.Rectangle(-110,-94.4,220,174.5), rect, new cjs.Rectangle(-110,-94.1,220,174.2), new cjs.Rectangle(-110,-93.4,220,173.4), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-86.5,220,166.6), new cjs.Rectangle(-110,-83.3,220,163.3), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-113.3,-80,223.4,160), new cjs.Rectangle(-117,-80,227,160), new cjs.Rectangle(-120.5,-80,230.5,160)];


(lib.hero_top6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_top6_img();
	this.instance.setTransform(-52.5,-33.8,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.5,-56,105.6,110.3);
p.frameBounds = [rect];


(lib.hero_top5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_top5_img();
	this.instance.setTransform(-112.6,-35.2,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.6,-56,193.1,144.9);
p.frameBounds = [rect];


(lib.hero_top4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_top4_img();
	this.instance.setTransform(-119,-39.7,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-119,-56,198,155);
p.frameBounds = [rect];


(lib.hero_top3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_top3_img();
	this.instance.setTransform(-113.9,-36.4,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.9,-56,193.1,149.5);
p.frameBounds = [rect];


(lib.hero_top2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_top2_img();
	this.instance.setTransform(-119.4,-39.8,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-119.4,-56,198,154.9);
p.frameBounds = [rect];


(lib.hero_top1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_top1_img();
	this.instance.setTransform(-55.4,-34.9,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.4,-56,110.9,112.1);
p.frameBounds = [rect];


(lib.hero_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// accessory
	this.accessory = new lib.hero_accessory_hand_all();
	this.accessory.setTransform(-151.7,-64.4);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// glasses
	this.glasses = new lib.hero_glasses_all();
	this.glasses.setTransform(58.7,-290.4);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// headdress
	this.headdress = new lib.hero_hat_all();
	this.headdress.setTransform(56.4,-366.5);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// eyelashes
	this.eyelashes = new lib.hero_eyelashes_all();
	this.eyelashes.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.eyelashes).wait(1));

	// body
	this.instance = new lib.eyes_img();
	this.instance.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// eyebrows
	this.eyebrows = new lib.hero_eyebrows_all();
	this.eyebrows.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.eyebrows).wait(1));

	// shadows
	this.shadows = new lib.hero_shadow_all();
	this.shadows.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// lips
	this.lips = new lib.hero_lips_all();
	this.lips.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// blush
	this.blush = new lib.hero_rouge_all();
	this.blush.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// body
	this.instance_1 = new lib.hairstyle_front_img();
	this.instance_1.setTransform(4,-369.7,0.243,0.243);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// body
	this.instance_2 = new lib.head1_img();
	this.instance_2.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bag
	this.bag = new lib.hero_bag_all();
	this.bag.setTransform(35.3,-132.9);

	this.timeline.addTween(cjs.Tween.get(this.bag).wait(1));

	// bottom
	this.bottom = new lib.hero_bottom_all();
	this.bottom.setTransform(64.7,-28);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// top
	this.top = new lib.hero_top_all();
	this.top.setTransform(62.6,-165.5);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// beads
	this.beads = new lib.hero_neclare_all();
	this.beads.setTransform(60.6,-230.9);

	this.timeline.addTween(cjs.Tween.get(this.beads).wait(1));

	// shoes
	this.shoes = new lib.hero_shoes_all();
	this.shoes.setTransform(39.7,318);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// tights
	this.tights = new lib.hero_socks_all();
	this.tights.setTransform(58.5,146.9);

	this.timeline.addTween(cjs.Tween.get(this.tights).wait(1));

	// body
	this.instance_3 = new lib.hero_underwear_img();
	this.instance_3.setTransform(3.8,-223.8,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// body
	this.instance_4 = new lib.body4_1_img();
	this.instance_4.setTransform(-175,-270.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// body
	this.instance_5 = new lib.curly_locon3_img();
	this.instance_5.setTransform(44.1,-326.6,0.515,0.515,0,8.5,-171.5);

	this.instance_6 = new lib.curly_locon3_img();
	this.instance_6.setTransform(61.3,-326.1,0.515,0.515,0,4,-176);

	this.instance_7 = new lib.curly_locon3_img();
	this.instance_7.setTransform(74.2,-323.9,0.515,0.515,-10.4);

	this.instance_8 = new lib.curly_locon3_img();
	this.instance_8.setTransform(62.5,-326.4,0.515,0.515,-3.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-225.1,-421.2,400.2,795.9);
p.frameBounds = [rect];


(lib.hero_for_makeup2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// eyelashes
	this.eyelashes = new lib.hero_eyelashes_all();
	this.eyelashes.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.eyelashes).wait(1));

	// body
	this.instance = new lib.eyes_img();
	this.instance.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// eyebrows
	this.eyebrows = new lib.hero_eyebrows_all();
	this.eyebrows.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.eyebrows).wait(1));

	// shadows
	this.shadows = new lib.hero_shadow_all();
	this.shadows.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// lips
	this.lips = new lib.hero_lips_all();
	this.lips.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// blush
	this.blush = new lib.hero_rouge_all();
	this.blush.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(15.3,-360.7,88,118.2);
p.frameBounds = [rect];


(lib.hero_for_makeup = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// eyelashes
	this.eyelashes = new lib.hero_eyelashes_all();
	this.eyelashes.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.eyelashes).wait(1));

	// body
	this.instance = new lib.eyes_img();
	this.instance.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// eyebrows
	this.eyebrows = new lib.hero_eyebrows_all();
	this.eyebrows.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.eyebrows).wait(1));

	// shadows
	this.shadows = new lib.hero_shadow_all();
	this.shadows.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// lips
	this.lips = new lib.hero_lips_all();
	this.lips.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// blush
	this.blush = new lib.hero_rouge_all();
	this.blush.setTransform(59.3,-301.6);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// body
	this.instance_1 = new lib.lokon_curl_rap();
	this.instance_1.setTransform(98.2,-317.1,0.267,0.267,0,-5.9,174.1,10,-212.1);

	this.instance_2 = new lib.lokon_curl_rap();
	this.instance_2.setTransform(20.8,-317.1,0.267,0.267,5.7,0,0,9.9,-212);

	this.instance_3 = new lib.rapunzel_fringle3_img();
	this.instance_3.setTransform(14.1,-362.2,0.426,0.468);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// body
	this.instance_4 = new lib.head1_img();
	this.instance_4.setTransform(15.3,-360.7,0.293,0.293);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// body
	this.instance_5 = new lib.body4_2_img();
	this.instance_5.setTransform(-13.4,-263.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// body
	this.instance_6 = new lib.lokon_curl_rap();
	this.instance_6.setTransform(88.3,-323,0.489,0.489,0,1.8,-178.2,2.8,-215.5);

	this.instance_7 = new lib.lokon_curl_rap();
	this.instance_7.setTransform(95.9,-324.3,0.489,0.489,0,-6.5,173.5,2.6,-215.5);

	this.instance_8 = new lib.lokon_curl_rap();
	this.instance_8.setTransform(33.4,-333.1,0.489,0.489,-1.8,0,0,2.7,-215.7);

	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(26,-334.3,0.489,0.489,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-21.2,-362.2,168.9,260);
p.frameBounds = [rect];


(lib.hero_bottom6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_bottom6_img();
	this.instance.setTransform(-56.7,-33,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.7,-56,110.9,121.2);
p.frameBounds = [rect];


(lib.hero_bottom5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_bottom5_img();
	this.instance.setTransform(-46.2,-31.8,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.2,-56,88.6,97.6);
p.frameBounds = [rect];


(lib.hero_bottom4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_bottom4_img();
	this.instance.setTransform(-49.4,-32.3,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.4,-56,92.9,94.3);
p.frameBounds = [rect];


(lib.hero_bottom3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_bottom3_img();
	this.instance.setTransform(-79,-29.7,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79,-56,158.1,233.5);
p.frameBounds = [rect];


(lib.hero_bottom2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_bottom2_img();
	this.instance.setTransform(-50.6,-32.3,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.6,-56,96.3,127.3);
p.frameBounds = [rect];


(lib.hero_bottom1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hero_bottom1_img();
	this.instance.setTransform(-60.2,-37.6,0.486,0.486);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-0.5,-36.8,0.64,0.64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.2,-56,122.6,122);
p.frameBounds = [rect];


(lib.headdress_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0.1,0.4,0.4,0,0,0,-0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.glasses_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.4,0.4,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.filters_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_exit_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9,scaleY:0.9},19).to({scaleX:1,scaleY:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, new cjs.Rectangle(-44.7,-24.8,89.6,49.8), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.2,-24.6,88.6,49.2), new cjs.Rectangle(-44,-24.4,88.1,49), new cjs.Rectangle(-43.8,-24.3,87.7,48.7), new cjs.Rectangle(-43.5,-24.2,87.2,48.4), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.1,-23.9,86.2,47.9), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-42.6,-23.6,85.3,47.3), new cjs.Rectangle(-42.3,-23.5,84.8,47.1), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-41.9,-23.2,83.9,46.6), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.4,-23,82.9,46.1), new cjs.Rectangle(-41.2,-22.8,82.4,45.8), new cjs.Rectangle(-40.9,-22.7,82,45.6), new cjs.Rectangle(-40.7,-22.6,81.5,45.3), new cjs.Rectangle(-40.5,-22.5,81,45), new cjs.Rectangle(-40.6,-22.5,81.3,45.2), new cjs.Rectangle(-40.7,-22.6,81.6,45.3), new cjs.Rectangle(-40.9,-22.7,81.9,45.5), new cjs.Rectangle(-41,-22.8,82.2,45.7), new cjs.Rectangle(-41.2,-22.9,82.5,45.8), new cjs.Rectangle(-41.3,-22.9,82.8,46), new cjs.Rectangle(-41.5,-23,83.1,46.2), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.8,-23.2,83.7,46.5), new cjs.Rectangle(-41.9,-23.3,84,46.7), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-42.2,-23.4,84.6,47), new cjs.Rectangle(-42.4,-23.5,84.9,47.2), new cjs.Rectangle(-42.5,-23.6,85.2,47.3), new cjs.Rectangle(-42.7,-23.7,85.5,47.5), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-43,-23.9,86.1,47.8), new cjs.Rectangle(-43.1,-23.9,86.4,48), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.4,-24.1,87,48.3), new cjs.Rectangle(-43.6,-24.2,87.3,48.5), new cjs.Rectangle(-43.7,-24.3,87.6,48.7), new cjs.Rectangle(-43.9,-24.4,87.9,48.8), new cjs.Rectangle(-44,-24.4,88.2,49), new cjs.Rectangle(-44.2,-24.5,88.5,49.2), new cjs.Rectangle(-44.3,-24.6,88.8,49.3), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.6,-24.8,89.4,49.7), new cjs.Rectangle(-44.8,-24.9,89.7,49.8), new cjs.Rectangle(-45,-25,90,50)];


(lib.corner_filters_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_filter_mc();
	this.instance.setTransform(14.9,-14.7,1,1,45,0,0,0.6,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.corner_filters_img();
	this.instance_1.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-99.3,189.4,189.3);
p.frameBounds = [rect];


(lib.bubbles = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bubblescopy();
	this.instance.setTransform(11,-7.4,1,1,0,0,0,-3.9,4.2);

	this.instance_1 = new lib.bubblescopy();
	this.instance_1.setTransform(25.5,27,1,1,157,0,0,-4,4.2);

	this.instance_2 = new lib.bubblescopy();
	this.instance_2.setTransform(-29.5,14.6,1,1,-118.5,0,0,-4,4.3);

	this.instance_3 = new lib.bubblescopy();
	this.instance_3.setTransform(-9.2,-38.6,1,1,0,0,0,-3.9,4.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.6,-60.9,131.2,121.8);
p.frameBounds = [rect];


(lib.bottom_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bottom6();
	this.instance.setTransform(0.6,46.7,0.834,0.834);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnRIFICXsFIExkEIC5AAIEPE/IATLKg");
	this.shape.setTransform(-6,48.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.6,-3,98.3,104.1);
p.frameBounds = [rect];


(lib.bottom_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bottom5();
	this.instance.setTransform(0.6,46.7,0.834,0.834);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmMHJIgDobIFEl4IC0gBIEnF1IgMIig");
	this.shape.setTransform(-0.4,41.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40.4,-4.7,80.2,92.1);
p.frameBounds = [rect];


(lib.bottom_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bottom4();
	this.instance.setTransform(0.2,51,0.91,0.91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnEFKICCoIIEikZICnAAIEHFQIA3ICIlhBdg");
	this.shape.setTransform(-3.8,43.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.1,-4,90.7,94.6);
p.frameBounds = [rect];


(lib.bottom_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bottom3();
	this.instance.setTransform(0,46.7,0.834,0.834);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoUNXIC22LIExlTIB1AAIFSGXIB7V4g");
	this.shape.setTransform(-1.7,86.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.9,-4,131.8,198.8);
p.frameBounds = [rect];


(lib.bottom_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bottom2();
	this.instance.setTransform(0.3,51,0.91,0.91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am8JeIAntlIF8ldIBvAAIFTF8IAUNNg");
	this.shape.setTransform(-1.8,58.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.3,-3,89.1,122.8);
p.frameBounds = [rect];


(lib.bottom_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_bottom1();
	this.instance.setTransform(0.6,51,0.91,0.91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApDHDIFywWIGCAAIGTQKIocCdg");
	this.shape.setTransform(0.2,57.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.8,-2.5,116.1,119.3);
p.frameBounds = [rect];


(lib.body_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1,"de":2,"fr":3,"es":4,"pt":5});

	// graph
	this.instance = new lib.hint_filter_en_img();
	this.instance.setTransform(-90,-30);

	this.instance_1 = new lib.hint_filter_ru_img();
	this.instance_1.setTransform(-90,-30);

	this.instance_2 = new lib.hint_filter_de_img();
	this.instance_2.setTransform(-90,-30);

	this.instance_3 = new lib.hint_filter_fr_img();
	this.instance_3.setTransform(-90,-30);

	this.instance_4 = new lib.hint_filter_es_img();
	this.instance_4.setTransform(-90,-30);

	this.instance_5 = new lib.hint_filter_pt_img();
	this.instance_5.setTransform(-90,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

	// decor
	this.instance_6 = new lib.hint_filter_arrow_mc();
	this.instance_6.setTransform(60,60);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-30,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.blush_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.beads_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0.1,0.4,0.4,0,0,0,-0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.balsam3_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.balsam3_1();
	this.instance.setTransform(-63.6,90.3,0.37,0.37,-158.8,0,0,-35.4,33);

	this.instance_1 = new lib.balsam3_1();
	this.instance_1.setTransform(-58.5,55.3,0.37,0.37,-158.8,0,0,-35.4,33);

	this.instance_2 = new lib.balsam3_1();
	this.instance_2.setTransform(-28.6,72.2,0.37,0.37,-158.8,0,0,-35.4,33);

	this.instance_3 = new lib.balsam3_1();
	this.instance_3.setTransform(-19.1,-69.6,0.37,0.37,-158.8,0,0,-35.4,33);

	this.instance_4 = new lib.balsam3_1();
	this.instance_4.setTransform(10.9,-103.5,0.37,0.37,-158.8,0,0,-35.4,33);

	this.instance_5 = new lib.balsam3_1();
	this.instance_5.setTransform(28.3,-62.4,0.37,0.37,-158.8,0,0,-35.4,33);

	this.instance_6 = new lib.balsam3_1();
	this.instance_6.setTransform(68.9,-74.7,0.37,0.37,-158.8,0,0,-35.4,33);

	this.instance_7 = new lib.balsam3_1();
	this.instance_7.setTransform(83,59.8,0.37,0.37,-158.8,0,0,-35.4,33);

	this.instance_8 = new lib.balsam3_1();
	this.instance_8.setTransform(96.9,90.3,0.37,0.37,-158.8,0,0,-35.4,33);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.7,-113.8,195.5,227.7);
p.frameBounds = [rect];


(lib.bag_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.4,0.4,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.arrow_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.animation_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-295,-295,590,590);
p.frameBounds = [rect];


(lib.animation_hero_main_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.hero_main_mc();
	this.instance.setTransform(1.4,1.4,0.537,0.537,0,0,0,2.6,2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.012},9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94,-198.7,190.9,400);
p.frameBounds = [rect, rect=new cjs.Rectangle(-93.9,-198.6,190.9,400), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-94,-198.7,190.9,400)];


(lib.animation_for_pointer_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_for_pointer_2_mc();
	this.instance.setTransform(0,0,0.111,0.111);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(35));

	// animation
	this.instance_1 = new lib.animation_for_pointer_2_mc();
	this.instance_1.setTransform(0,0,0.111,0.111);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(30));

	// animation
	this.instance_2 = new lib.animation_for_pointer_2_mc();
	this.instance_2.setTransform(0,0,0.111,0.111);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-10,-10,20,20), new cjs.Rectangle(-11.9,-11.9,24,24), new cjs.Rectangle(-13.9,-13.9,28,28), new cjs.Rectangle(-15.9,-15.9,32,32), new cjs.Rectangle(-17.9,-17.9,36,36), new cjs.Rectangle(-20,-20,40,40), new cjs.Rectangle(-23.9,-23.9,48,48), new cjs.Rectangle(-27.9,-27.9,56,56), new cjs.Rectangle(-31.9,-31.9,64,64), new cjs.Rectangle(-35.9,-35.9,72,72), new cjs.Rectangle(-39.9,-39.9,80,80), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-47.9,-47.9,96,96), new cjs.Rectangle(-51.9,-51.9,104,104), new cjs.Rectangle(-55.9,-55.9,112,112), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), rect=null, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.animation_for_pointer_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.accessory_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.4,0.4,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// logo
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600.1,300.1,0.5,0.5,0,0,0,0.1,0.1);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({regX:0,regY:0,scaleX:1,scaleY:1,x:600,y:300,alpha:1},10).wait(9).to({scaleX:0.5,scaleY:0.5,alpha:0.012},11).to({_off:true},1).wait(20));

	// curtain_1
	this.instance_1 = new lib.curtain_1_mc();
	this.instance_1.setTransform(-1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({x:0},18).wait(9).to({x:-1000},30).wait(2));

	// curtain_2
	this.instance_2 = new lib.curtain_2_mc();
	this.instance_2.setTransform(1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({x:0},18).wait(9).to({x:1000},30).wait(2));

	// bg
	this.instance_3 = new lib.curtain_3_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).wait(9).to({_off:true},1).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1000,0,3200,600);
p.frameBounds = [rect, rect, new cjs.Rectangle(-944.4,0,3088.9,600), new cjs.Rectangle(-888.9,0,2977.8,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-777.7,0,2755.5,600), new cjs.Rectangle(-722.2,0,2644.4,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-611.1,0,2422.2,600), new cjs.Rectangle(-555.5,0,2311.1,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-444.4,0,2088.9,600), new cjs.Rectangle(-388.9,0,1977.8,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-277.7,0,1755.5,600), new cjs.Rectangle(-222.2,0,1644.5,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-111.1,0,1422.2,600), new cjs.Rectangle(-55.5,0,1311.1,600), rect=new cjs.Rectangle(0,0,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-33.3,0,1266.7,600), new cjs.Rectangle(-66.6,0,1333.3,600), new cjs.Rectangle(-100,0,1400,600), new cjs.Rectangle(-133.3,0,1466.7,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-200,0,1600,600), new cjs.Rectangle(-233.3,0,1666.7,600), new cjs.Rectangle(-266.6,0,1733.3,600), new cjs.Rectangle(-300,0,1800,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-366.6,0,1933.3,600), new cjs.Rectangle(-400,0,2000,600), new cjs.Rectangle(-433.3,0,2066.7,600), new cjs.Rectangle(-466.6,0,2133.3,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-533.3,0,2266.7,600), new cjs.Rectangle(-566.6,0,2333.3,600), new cjs.Rectangle(-600,0,2400,600), new cjs.Rectangle(-633.3,0,2466.7,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-700,0,2600,600), new cjs.Rectangle(-733.3,0,2666.7,600), new cjs.Rectangle(-766.6,0,2733.3,600), new cjs.Rectangle(-800,0,2800,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-866.6,0,2933.3,600), new cjs.Rectangle(-900,0,3000,600), new cjs.Rectangle(-933.3,0,3066.7,600), new cjs.Rectangle(-966.6,0,3133.3,600), rect=new cjs.Rectangle(-1000,0,3200,600), rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_3_mc();
	this.instance.setTransform(200,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(50,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(46.3,106.8,302.5,181.5), new cjs.Rectangle(35.2,97.1,309.9,186), new cjs.Rectangle(16.7,81.1,322.2,193.4), new cjs.Rectangle(-9.3,58.6,339.5,203.7), new cjs.Rectangle(-42.6,29.7,361.7,217.1), new cjs.Rectangle(-83.3,-5.5,388.9,233.4), new cjs.Rectangle(-131.4,-47.2,421,252.6), new cjs.Rectangle(-187,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.radio_button_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_3_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_2_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40.5);
p.frameBounds = [rect];


(lib.radio_button_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_1_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_0_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.gravity_explosion_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// container
	this.example_mc = new lib.ParticleGravityExplosionMC();

	this.timeline.addTween(cjs.Tween.get(this.example_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.blinking_light_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.blinking_light_1_mc();
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.8,scaleY:0.8,alpha:0.012},14).to({scaleX:1,scaleY:1,alpha:0.5},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-59.1,-59.1,118.3,118.3), new cjs.Rectangle(-58.2,-58.2,116.6,116.6), new cjs.Rectangle(-57.4,-57.4,114.9,114.9), new cjs.Rectangle(-56.5,-56.5,113.2,113.2), new cjs.Rectangle(-55.7,-55.7,111.5,111.5), new cjs.Rectangle(-54.8,-54.8,109.7,109.7), new cjs.Rectangle(-54,-54,108,108), new cjs.Rectangle(-53.1,-53.1,106.3,106.3), new cjs.Rectangle(-52.2,-52.2,104.6,104.6), new cjs.Rectangle(-51.4,-51.4,102.9,102.9), new cjs.Rectangle(-50.5,-50.5,101.2,101.2), new cjs.Rectangle(-49.7,-49.7,99.5,99.5), new cjs.Rectangle(-48.8,-48.8,97.7,97.7), new cjs.Rectangle(-48,-48,96,96), new cjs.Rectangle(-48.7,-48.7,97.6,97.6), new cjs.Rectangle(-49.5,-49.5,99.2,99.2), new cjs.Rectangle(-50.3,-50.3,100.8,100.8), new cjs.Rectangle(-51.1,-51.1,102.4,102.4), new cjs.Rectangle(-51.9,-51.9,104,104), new cjs.Rectangle(-52.7,-52.7,105.6,105.6), new cjs.Rectangle(-53.5,-53.5,107.2,107.2), new cjs.Rectangle(-54.3,-54.3,108.8,108.8), new cjs.Rectangle(-55.1,-55.1,110.4,110.4), new cjs.Rectangle(-55.9,-55.9,112,112), new cjs.Rectangle(-56.7,-56.7,113.6,113.6), new cjs.Rectangle(-57.5,-57.5,115.2,115.2), new cjs.Rectangle(-58.3,-58.3,116.8,116.8), new cjs.Rectangle(-59.1,-59.1,118.4,118.4), new cjs.Rectangle(-60,-60,120,120)];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.sound_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_4_mc();
	this.instance.setTransform(7,0,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.sound_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.sound_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();
	this.instance.setTransform(0,0,1.167,1.167);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40,-40,80,80)];


(lib.play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({x:5},5).to({x:-5},10).to({x:0},5).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97,-96.4,193.6,193), new cjs.Rectangle(-98,-95.9,194.1,192), new cjs.Rectangle(-99,-95.4,194.6,191), new cjs.Rectangle(-100,-95,195,190), new cjs.Rectangle(-99,-95,194,190), new cjs.Rectangle(-98,-95,193,190), new cjs.Rectangle(-97,-95,192,190), new cjs.Rectangle(-96,-95,191,190), new cjs.Rectangle(-95,-95,190,190)];


(lib.photo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.photo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.next_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(34).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-96.4,-96.4,193,193), new cjs.Rectangle(-95.9,-95.9,192,192), new cjs.Rectangle(-95.4,-95.4,191,191), new cjs.Rectangle(-95,-95,190,190)];


(lib.more_games_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_7_mc();
	this.instance.setTransform(97.9,45,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_1 = new lib.more_games_7_mc();
	this.instance_1.setTransform(127.2,56.6,1.553,1.553,0,0,0,3.5,3.9);

	this.instance_2 = new lib.more_games_7_mc();
	this.instance_2.setTransform(117.9,50.5,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_3 = new lib.more_games_7_mc();
	this.instance_3.setTransform(26.9,80,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_4 = new lib.more_games_7_mc();
	this.instance_4.setTransform(56.4,108.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_5 = new lib.more_games_7_mc();
	this.instance_5.setTransform(71.4,113.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_6 = new lib.more_games_11_mc();
	this.instance_6.setTransform(94.6,90.6,0.964,0.964,-15,0,0,22.1,10);

	this.instance_7 = new lib.more_games_13_mc();
	this.instance_7.setTransform(16,64.1,0.987,0.987,60,0,0,11.8,12);

	this.instance_8 = new lib.more_games_13_mc();
	this.instance_8.setTransform(64,100.6,1.051,1.051,0,0,0,11.9,11.9);

	this.instance_9 = new lib.more_games_12_img();
	this.instance_9.setTransform(10.7,37.7);

	this.instance_10 = new lib.more_games_14_mc();
	this.instance_10.setTransform(82,109.1,0.929,0.929,180,0,0,8.3,13.3);

	this.instance_11 = new lib.more_games_9_mc();
	this.instance_11.setTransform(79.8,80.3,1,1,0,0,0,41.1,30);

	this.instance_12 = new lib.more_games_15_mc();
	this.instance_12.setTransform(81.5,45.2,2.743,2.743,0,0,0,3.8,3.8);

	this.instance_13 = new lib.more_games_14_mc();
	this.instance_13.setTransform(53.4,48.6,1.196,1.196,150,0,0,8.3,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_14 = new lib.more_games_11_img();
	this.instance_14.setTransform(95,33.3,0.897,0.897,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 2
	this.instance_15 = new lib.more_games_4_img();
	this.instance_15.setTransform(26.4,5.4,0.339,0.339,-15);

	this.instance_16 = new lib.more_games_5_img();
	this.instance_16.setTransform(98.4,5.1,0.239,0.239,30);

	this.instance_17 = new lib.more_games_2_img();
	this.instance_17.setTransform(107,0,0.529,0.529,15);

	this.instance_18 = new lib.more_games_3_img();
	this.instance_18.setTransform(44.2,4.7,0.316,0.316);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,150.7,122.4);
p.frameBounds = [rect];


(lib.more_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_12_mc();
	this.instance.setTransform(-4.8,-46.8,0.322,0.322,0,0,0,25,25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(32));

	// animation
	this.instance_1 = new lib.more_games_12_mc();
	this.instance_1.setTransform(-4.8,25.2,0.322,0.322,0,0,0,25,25);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(36).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(37));

	// animation
	this.instance_2 = new lib.more_games_12_mc();
	this.instance_2.setTransform(-45.1,-28.6,0.418,0.418,0,0,0,25,25);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(41));

	// animation
	this.instance_3 = new lib.more_games_12_mc();
	this.instance_3.setTransform(17.9,11.3,0.418,0.418,0,0,0,25,25);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(48));

	// animation
	this.instance_4 = new lib.more_games_8_mc();
	this.instance_4.setTransform(38.3,-2.7,1,1,-105,0,0,24.9,33.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(19).to({_off:false},0).to({rotation:0,x:62.7,y:23.2},11,cjs.Ease.get(1)).wait(54).to({scaleX:0.69,scaleY:0.69,rotation:-105,x:34.8,y:7.2},12,cjs.Ease.get(-1)).to({_off:true},2).wait(8));

	// animation
	this.instance_5 = new lib.more_games_5_mc();
	this.instance_5.setTransform(0.2,-6.5,1.074,0.924,0,0,0,67.1,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({regX:67.2,scaleX:0.96,scaleY:0.83,y:-5},4,cjs.Ease.get(-1)).to({scaleX:1,scaleY:0.57,y:-25.8},2).to({regX:67.1,scaleX:1.07,scaleY:0.07,y:-58.5},4).to({_off:true},1).wait(72).to({_off:false},0).to({scaleY:0.92,y:-6.5},7).to({y:-4.5},2).to({y:-6.5},2).wait(3));

	// animation
	this.instance_6 = new lib.more_games_3_mc();
	this.instance_6.setTransform(0.3,21.9,1.074,1.074,0,0,0,67.2,47.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2,y:20.3},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3,y:21.9},4,cjs.Ease.get(1)).wait(82).to({y:23.9},2).to({y:21.9},2).wait(3));

	// animation
	this.instance_7 = new lib.more_games_4_mc();
	this.instance_7.setTransform(3,2.2,0.815,0.685,0,0,0,75.3,61.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(13).to({_off:false},0).to({scaleX:1,scaleY:0.84,x:3.5,y:-3.3},6).to({scaleY:1.09,y:-18.8},6,cjs.Ease.get(1)).to({scaleY:1,y:-13.3},2).wait(58).to({scaleY:0.88,y:-5.7},6).to({regX:75.4,scaleX:0.91,scaleY:0.79,y:1.4},7).to({_off:true},1).wait(7));

	// animation
	this.instance_8 = new lib.more_games_2_mc();
	this.instance_8.setTransform(0.3,6.9,1.074,1.074,0,0,0,67.2,61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3},4,cjs.Ease.get(1)).wait(82).to({y:8.9},2).to({y:6.9},2).wait(3));

	// animation
	this.instance_9 = new lib.more_games_6_mc();
	this.instance_9.setTransform(0.2,-61.5,1.074,0.039,0,180,0,67.1,57.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(20).to({_off:false},0).to({regY:57.1,scaleY:0.29,y:-72.8},5).wait(60).to({regY:57.5,scaleY:0.04,y:-61.5},6,cjs.Ease.get(-1)).to({_off:true},1).wait(14));

	// graph
	this.instance_10 = new lib.more_games_10_mc();
	this.instance_10.setTransform(2.2,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(106));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.3,-59.4,145,139.6);
p.frameBounds = [rect, rect=new cjs.Rectangle(-72.2,-59.3,144.9,139.5), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-71.8,-58.9,144,139.1), new cjs.Rectangle(-70.3,-57.6,142.4,137.8), new cjs.Rectangle(-68,-55.4,140.1,135.6), new cjs.Rectangle(-67.6,-52.3,139.7,132.6), new cjs.Rectangle(-68,-55.5,140.1,135.7), new cjs.Rectangle(-70.4,-58.6,142.5,138.9), new cjs.Rectangle(-71.8,-59.5,144,139.7), new cjs.Rectangle(-72.3,-60.3,146.5,140.6), new cjs.Rectangle(-72.2,-61.3,148.7,141.6), new cjs.Rectangle(-72.2,-62.2,151.1,142.5), new cjs.Rectangle(-72.2,-64.6,151.1,144.8), new cjs.Rectangle(-72.2,-71.8,158.9,152), new cjs.Rectangle(-72.2,-77.7,164.1,158), new cjs.Rectangle(-72.2,-83.3,166.4,163.6), new cjs.Rectangle(-72.2,-89.6,166.5,169.9), new cjs.Rectangle(-72.2,-96,165.6,176.2), new cjs.Rectangle(-72.2,-95.9,164.1,176.2), new cjs.Rectangle(-72.2,-95.9,162.5,176.2), new cjs.Rectangle(-72.2,-95.9,161.1,176.2), new cjs.Rectangle(-72.2,-95.9,160.2,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-96,160.1,176.2), new cjs.Rectangle(-72.2,-95.1,160.6,175.4), new cjs.Rectangle(-72.2,-92.5,161.4,172.7), new cjs.Rectangle(-72.2,-88.1,162.1,168.3), new cjs.Rectangle(-72.2,-82,162.5,162.3), new cjs.Rectangle(-72.2,-74.2,162.4,154.4), new cjs.Rectangle(-72.2,-64.6,161.3,144.8), new cjs.Rectangle(-72.2,-62.2,158.6,142.5), new cjs.Rectangle(-72.2,-61.8,153.8,142), new cjs.Rectangle(-72.2,-61.4,148,141.6), new cjs.Rectangle(-72.2,-61,147.1,141.2), new cjs.Rectangle(-72.2,-60.6,146,140.8), new cjs.Rectangle(-72.2,-60.2,145,140.4), new cjs.Rectangle(-72.2,-59.8,144.9,140), new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.5), new cjs.Rectangle(-72.3,-57.4,145,137.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.6), rect=new cjs.Rectangle(-72.3,-59.4,145,139.6), rect, rect];


(lib.logo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ak2F3QgagPgdgZIABAAQh0hjg1hFIgFgIIgCgBIgKgOIgBgCQgpAyhWBFQgWASgTALQgNAHgNgFQgWgGgZgLQhmgyg0gnQg7gvgmg1QgWgfgNggQgPgggEgiQgLhiA/g0QAnghA2gGQAdgEAaAEQAbgJAfgDQAjgEAjADQAWACAVAFQAjgZA0gGIAAAAIACAAIAKgBIACAAIADAAQAeg8A+gcQA/geBHAKQBSANAyAuQAkAgAZA2QAmgsAsgVIAAAAQA+gfBPANQBIAKAzAvQAPAOAMAPQAwAJAdAbQAXAVAQAiQAYgcAdgOQAegOAlABIgDgHIgCgNIAAgBIAAgBIgBgDIAAgBQgGg2AigcQAWgSAdgEQAhgDAZANQASAJAPASQAKgWAQgMIgBAAQAWgTAhgDQAdgEAZANQApATAGA2IAAADIABAOIAAAFIAHgIIA/gsIADgBIACgBIAIgDQA4gXA6ANQAxAJAjAkQAYAYARAlIAFAKIAAADQAKAZAGAcIAAABIACAPIAAAAQAEAlgEAqIgBALQgJBIgiBNQgeBDhLBnQgSAagTASQgLALgPgBQgaAAgfgGIAAAAQh+gXhDgcQhOghg5gvQgigdgZggIgaAVIgBAAIAEAIQABAFgKADQgIACgLgBQgqAZhDAeQgXAKgSAFQgMADgKgGQgRgKgTgQQgogjgcgcQgFAGgFACQgRAGgQAEQgiAhgoAfIgBAAIgBABQhGAyiJA9QgiAPgeAIIgLACQgMAAgLgHg");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-220,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({regX:-0.1,regY:0.1,scaleX:0.53,scaleY:0.53,x:-200.1},0).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:29.9,x:0},15).to({regX:0.1,regY:-0.1,scaleX:0.53,scaleY:0.53,rotation:30,x:200.1},15).wait(1));

	// graph
	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.instruction_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.instruction_1_mc_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.full_screen_1_mc();

	this.instance_1 = new lib.full_screen_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.free_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.free_games_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({y:-5},5).to({y:0},5).to({y:-5},5).to({y:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120)];


(lib.free_games_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.free_games_3_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// icon
	this.instance_1 = new lib.free_games_1_mc();
	this.instance_1.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.17,scaleY:1.17,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-70,-70,140,140)];


(lib.credits_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.credits_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_play_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:0.83,scaleY:0.83,x:-5},10).to({x:5},10).to({scaleX:1,scaleY:1,x:0},10).wait(21));

	// bg
	this.instance_1 = new lib.banner_play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_2_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUUMAAAgomIcHAAMAAAAomg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_1_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUTMAAAgolIcHAAMAAAAolg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.again_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.again_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.redirect_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(585,115);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// banner
	this.banner_mc = new lib.redirect_2_mc();
	this.banner_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.banner_mc).wait(1));

	// bg
	this.instance = new lib.redirect_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_6_mc();
	this.indicator_mc.setTransform(-130,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-35,300,70);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.instruction_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.instruction_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.uhod_za_licom_41 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_44 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(44).call(this.frame_44).wait(1));

	// Слой 3
	this.instance = new lib.pipetka2();
	this.instance.setTransform(-157.8,-77.3,0.419,0.419,-31.7,0,0,-1.2,71.5);

	this.instance_1 = new lib.pipetka3();
	this.instance_1.setTransform(-73.8,-93.3,0.419,0.419,-31.7,0,0,-1.2,71.5);
	this.instance_1._off = true;

	this.instance_2 = new lib.pipetka();
	this.instance_2.setTransform(-73.8,-93.3,0.419,0.419,-31.7,0,0,-1.2,71.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-73.8,y:-93.3},9).to({_off:true},1).wait(35));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},1).wait(20).to({_off:true},1).wait(14));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(30).to({_off:false},1).to({regX:-1.1,rotation:-110.4,x:-193.2,y:-102.7,alpha:0.012},9).to({_off:true},1).wait(4));

	// Слой 11
	this.instance_3 = new lib.blesk1();
	this.instance_3.setTransform(55.9,85.5,0.635,0.635);

	this.instance_4 = new lib.blesk2();
	this.instance_4.setTransform(89.9,73.4,0.635,0.635);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(45));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(45));

	// Слой 8
	this.instance_6 = new lib.hero_eyelashes1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(45));

	// Слой 7
	this.instance_7 = new lib.eyes_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(45));

	// Слой 6
	this.instance_8 = new lib.hero_eyebrows1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(45));

	// Слой 5
	this.instance_9 = new lib.hero_shadow0_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(45));

	// Слой 9
	this.instance_10 = new lib.hero_lips0_2();
	this.instance_10.setTransform(-47,-197);
	this.instance_10.alpha = 0.012;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(28).to({_off:false},0).to({alpha:1},9).wait(8));

	// Слой 4
	this.instance_11 = new lib.hero_lips0_1();
	this.instance_11.setTransform(-47,-197);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(34).to({alpha:0.012},3).to({_off:true},1).wait(7));

	// Слой 13
	this.instance_12 = new lib.lokon_curl_rap();
	this.instance_12.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_13 = new lib.lokon_curl_rap();
	this.instance_13.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_14 = new lib.rapunzel_fringle3_img();
	this.instance_14.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(45));

	// Слой 2
	this.instance_15 = new lib.head1_img();
	this.instance_15.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_16 = new lib.body4_2_img();
	this.instance_16.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_18 = new lib.lokon_curl_rap();
	this.instance_18.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_19 = new lib.lokon_curl_rap();
	this.instance_19.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_20 = new lib.lokon_curl_rap();
	this.instance_20.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(45));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_40 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.pipetka2();
	this.instance.setTransform(-157.8,-77.3,0.419,0.419,-31.7,0,0,-1.2,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 11
	this.instance_1 = new lib.blesk1();
	this.instance_1.setTransform(55.9,85.5,0.635,0.635);

	this.instance_2 = new lib.blesk2();
	this.instance_2.setTransform(89.9,73.4,0.635,0.635);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 6
	this.instance_6 = new lib.hero_eyebrows1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 5
	this.instance_7 = new lib.hero_shadow0_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 4
	this.instance_8 = new lib.hero_lips0_1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 13
	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_10 = new lib.lokon_curl_rap();
	this.instance_10.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_11 = new lib.rapunzel_fringle3_img();
	this.instance_11.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

	// Слой 2
	this.instance_12 = new lib.head1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_13 = new lib.body4_2_img();
	this.instance_13.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect];


(lib.uhod_za_licom_39 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 3
	this.instance = new lib.pipetka2();
	this.instance.setTransform(-4.6,69.7,0.419,0.419,0,0,0,-1.2,71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-31.7,x:-157.8,y:-77.3},9).wait(1));

	// Слой 11
	this.instance_1 = new lib.blesk1();
	this.instance_1.setTransform(55.9,85.5,0.635,0.635);

	this.instance_2 = new lib.blesk2();
	this.instance_2.setTransform(89.9,73.4,0.635,0.635);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 14
	this.instance_3 = new lib.table_img();
	this.instance_3.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 8
	this.instance_4 = new lib.hero_eyelashes1_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 7
	this.instance_5 = new lib.eyes_img();
	this.instance_5.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 6
	this.instance_6 = new lib.hero_eyebrows1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 5
	this.instance_7 = new lib.hero_shadow0_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 4
	this.instance_8 = new lib.hero_lips0_1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 13
	this.instance_9 = new lib.lokon_curl_rap();
	this.instance_9.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_10 = new lib.lokon_curl_rap();
	this.instance_10.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_11 = new lib.rapunzel_fringle3_img();
	this.instance_11.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 2
	this.instance_12 = new lib.head1_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_13 = new lib.body4_2_img();
	this.instance_13.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_14 = new lib.lokon_curl_rap();
	this.instance_14.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_15 = new lib.lokon_curl_rap();
	this.instance_15.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_16 = new lib.lokon_curl_rap();
	this.instance_16.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_17 = new lib.lokon_curl_rap();
	this.instance_17.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_110 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(110).call(this.frame_110).wait(1));

	// Слой 15
	this.instance = new lib.balsam1();
	this.instance.setTransform(65.6,-220.4,1,1,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:24.6,y:-214.4},10).wait(6).to({x:-76.4,y:-46.5},16).wait(7).to({x:67.6,y:-63.5},20).wait(5).to({x:256.6,y:11.5,alpha:0.012},16).to({_off:true},1).wait(30));

	// Слой 17
	this.instance_1 = new lib.balsam1_1();
	this.instance_1.setTransform(17,-125.2,0.257,0.124,-17.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({_off:false},0).to({scaleX:0.48,scaleY:0.57,rotation:7.7,x:28.4,y:-100.3},5).to({rotation:7.7},17).to({alpha:0.012},17).to({_off:true},1).wait(12));

	// Слой 16
	this.instance_2 = new lib.balsam1_1();
	this.instance_2.setTransform(-124.3,-107.3,0.282,0.124,-12.2);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32).to({_off:false},0).to({scaleX:0.38,scaleY:0.57,x:-125.6,y:-99.3},7).wait(42).to({alpha:0.012},17).to({_off:true},1).wait(12));

	// Слой 11
	this.instance_3 = new lib.balsam1_1();
	this.instance_3.setTransform(-21.4,-280.3,0.27,0.19);
	this.instance_3._off = true;

	this.instance_4 = new lib.inst2();
	this.instance_4.setTransform(-49.5,45.2);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10).to({_off:false},0).to({scaleX:0.57,scaleY:0.57,x:-49.6,y:-269.3},6).wait(65).to({alpha:0.012},17).to({_off:true},1).wait(12));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100).to({_off:false},0).to({alpha:1},10).wait(1));

	// Слой 14
	this.instance_5 = new lib.table_img();
	this.instance_5.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(111));

	// Слой 8
	this.instance_6 = new lib.hero_eyelashes1_img();
	this.instance_6.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(111));

	// Слой 7
	this.instance_7 = new lib.eyes_img();
	this.instance_7.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(111));

	// Слой 10
	this.instance_8 = new lib.eyebrows_v();
	this.instance_8.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_9 = new lib.eyebrows_v();
	this.instance_9.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_10 = new lib.eyebrows_v();
	this.instance_10.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_11 = new lib.eyebrows_v();
	this.instance_11.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_12 = new lib.eyebrows_v();
	this.instance_12.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_13 = new lib.eyebrows_v();
	this.instance_13.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_14 = new lib.eyebrows_v();
	this.instance_14.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_15 = new lib.eyebrows_v();
	this.instance_15.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_16 = new lib.eyebrows_v();
	this.instance_16.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_17 = new lib.eyebrows_v();
	this.instance_17.setTransform(-150,-220,0.887,0.887);

	this.instance_18 = new lib.eyebrows_v();
	this.instance_18.setTransform(-143.5,-220,0.887,0.887);

	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(111));

	// Слой 6
	this.instance_22 = new lib.hero_eyebrows1_img();
	this.instance_22.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(111));

	// Слой 5
	this.instance_23 = new lib.hero_shadow0_img();
	this.instance_23.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(111));

	// Слой 4
	this.instance_24 = new lib.hero_lips0_1_img();
	this.instance_24.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(111));

	// Слой 9
	this.instance_25 = new lib.hero_sin_img();
	this.instance_25.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(111));

	// Слой 13
	this.instance_26 = new lib.lokon_curl_rap();
	this.instance_26.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_27 = new lib.lokon_curl_rap();
	this.instance_27.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_28 = new lib.rapunzel_fringle3_img();
	this.instance_28.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(111));

	// Слой 3
	this.instance_29 = new lib.head0_1();
	this.instance_29.setTransform(-47,-197);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(80).to({alpha:0.398},18).wait(13));

	// Слой 2
	this.instance_30 = new lib.head1_img();
	this.instance_30.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_31 = new lib.body4_2_img();
	this.instance_31.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_32 = new lib.lokon_curl_rap();
	this.instance_32.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_33 = new lib.lokon_curl_rap();
	this.instance_33.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_34 = new lib.lokon_curl_rap();
	this.instance_34.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_35 = new lib.lokon_curl_rap();
	this.instance_35.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30}]}).wait(111));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_168 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(168).call(this.frame_168).wait(1));

	// Слой 16
	this.instance = new lib.balsam3();
	this.instance.setTransform(116.8,-127.2,0.575,0.575,-15.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:68.9,y:-41.5},9).wait(4).to({x:54.9,y:-70.2},9).wait(4).to({x:39.4,y:-207.2},9).wait(4).to({x:-2.6,y:-192.8},9).wait(4).to({x:-15.6,y:-235.8},9).wait(4).to({x:-51,y:-199.8},8).wait(4).to({x:-63,y:-57.8},9).wait(4).to({x:-86.6,y:-75.8},11).wait(5).to({x:-96.6,y:-38.6},11).wait(5).to({x:-250.5,y:26.4,alpha:0.012},14).to({_off:true},1).wait(32));

	// Слой 15
	this.instance_1 = new lib.balsam1();
	this.instance_1.setTransform(101.4,56.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(169));

	// Слой 14
	this.instance_2 = new lib.table_img();
	this.instance_2.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(169));

	// Слой 8
	this.instance_3 = new lib.hero_eyelashes1_img();
	this.instance_3.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(169));

	// Слой 7
	this.instance_4 = new lib.eyes_img();
	this.instance_4.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(169));

	// Слой 26
	this.instance_5 = new lib.balsam3_2();
	this.instance_5.setTransform(-47,-182.9);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(138).to({_off:false},0).to({alpha:0.012},29).to({_off:true},1).wait(1));

	// Слой 25
	this.instance_6 = new lib.balsam3_1();
	this.instance_6.setTransform(-119.4,-89.2,0.212,0.212,-158.8,0,0,-35.4,33.2);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(117).to({_off:false},0).to({regY:33,scaleX:0.37,scaleY:0.37,x:-110.7,y:-92.6,alpha:1},5).wait(15).to({_off:true},1).wait(31));

	// Слой 24
	this.instance_7 = new lib.balsam3_1();
	this.instance_7.setTransform(-112,-127.2,0.209,0.209,-158.8,0,0,-35.4,33);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(101).to({_off:false},0).to({scaleX:0.37,scaleY:0.37,x:-105.5,y:-127.6,alpha:1},5).wait(31).to({_off:true},1).wait(31));

	// Слой 23
	this.instance_8 = new lib.balsam3_1();
	this.instance_8.setTransform(-83.5,-112.2,0.229,0.229,-158.8,0,0,-35.4,33);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(86).to({_off:false},0).to({scaleX:0.37,scaleY:0.37,x:-75.7,y:-110.7,alpha:1},4).wait(47).to({_off:true},1).wait(31));

	// Слой 22
	this.instance_9 = new lib.balsam3_1();
	this.instance_9.setTransform(-73.3,-251.7,0.225,0.225,-158.8,0,0,-35.3,33);
	this.instance_9.alpha = 0.012;
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(73).to({_off:false},0).to({regX:-35.4,scaleX:0.37,scaleY:0.37,x:-66.2,y:-252.5,alpha:1},4).wait(60).to({_off:true},1).wait(31));

	// Слой 21
	this.instance_10 = new lib.balsam3_1();
	this.instance_10.setTransform(-36.2,-286.5,0.264,0.264,-158.8,0,0,-35.4,33);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(61).to({_off:false},0).to({scaleX:0.37,scaleY:0.37},4).wait(72).to({_off:true},1).wait(31));

	// Слой 20
	this.instance_11 = new lib.balsam3_1();
	this.instance_11.setTransform(-18.7,-245.4,0.248,0.248,-158.8,0,0,-35.6,33);
	this.instance_11.alpha = 0.012;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(48).to({_off:false},0).to({regX:-35.4,scaleX:0.37,scaleY:0.37,x:-18.8,y:-245.3,alpha:1},4).wait(85).to({_off:true},1).wait(31));

	// Слой 19
	this.instance_12 = new lib.balsam3_1();
	this.instance_12.setTransform(20.3,-258.6,0.256,0.256,-158.8,0,0,-35.3,33);
	this.instance_12.alpha = 0.012;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(35).to({_off:false},0).to({regX:-35.4,scaleX:0.37,scaleY:0.37,x:21.9,y:-257.6,alpha:1},4).wait(98).to({_off:true},1).wait(31));

	// Слой 18
	this.instance_13 = new lib.balsam3_1();
	this.instance_13.setTransform(36,-123.2,0.221,0.221,-158.8,0,0,-35.5,33);
	this.instance_13.alpha = 0.012;
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(22).to({_off:false},0).to({regX:-35.4,scaleX:0.37,scaleY:0.37,x:35.9,y:-123.1,alpha:1},4).wait(111).to({_off:true},1).wait(31));

	// Слой 17
	this.instance_14 = new lib.balsam3_1();
	this.instance_14.setTransform(48,-93.1,0.218,0.218,-158.8,0,0,-35.3,32.9);
	this.instance_14.alpha = 0.012;
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(9).to({_off:false},0).to({regX:-35.4,regY:33,scaleX:0.37,scaleY:0.37,x:49.8,y:-92.6,alpha:1},4).wait(124).to({_off:true},1).wait(31));

	// Слой 11
	this.instance_15 = new lib.prish2();
	this.instance_15.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_16 = new lib.prish2();
	this.instance_16.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_17 = new lib.prish2();
	this.instance_17.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_18 = new lib.prish2();
	this.instance_18.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_19 = new lib.prish2();
	this.instance_19.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_20 = new lib.prish2();
	this.instance_20.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_21 = new lib.prish2();
	this.instance_21.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_22 = new lib.prish2();
	this.instance_22.setTransform(-53,-279.5,0.887,0.887);

	this.instance_23 = new lib.prish2();
	this.instance_23.setTransform(-88.7,-245.8,0.887,0.887);

	this.instance_24 = new lib.prish3();
	this.instance_24.setTransform(-52.5,-184.2);
	this.instance_24._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).to({state:[{t:this.instance_24}]},138).to({state:[{t:this.instance_24}]},29).to({state:[]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(138).to({_off:false},0).to({alpha:0.012},29).to({_off:true},1).wait(1));

	// Слой 10
	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_32 = new lib.eyebrows_v();
	this.instance_32.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_33 = new lib.eyebrows_v();
	this.instance_33.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_34 = new lib.eyebrows_v();
	this.instance_34.setTransform(-150,-220,0.887,0.887);

	this.instance_35 = new lib.eyebrows_v();
	this.instance_35.setTransform(-143.5,-220,0.887,0.887);

	this.instance_36 = new lib.eyebrows_v();
	this.instance_36.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_37 = new lib.eyebrows_v();
	this.instance_37.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_38 = new lib.eyebrows_v();
	this.instance_38.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_38},{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25}]}).wait(169));

	// Слой 6
	this.instance_39 = new lib.hero_eyebrows1_img();
	this.instance_39.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(169));

	// Слой 5
	this.instance_40 = new lib.hero_shadow0_img();
	this.instance_40.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_40).wait(169));

	// Слой 4
	this.instance_41 = new lib.hero_lips0_1_img();
	this.instance_41.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_41).wait(169));

	// Слой 9
	this.instance_42 = new lib.hero_sin_img();
	this.instance_42.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_42).wait(169));

	// Слой 13
	this.instance_43 = new lib.lokon_curl_rap();
	this.instance_43.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_44 = new lib.lokon_curl_rap();
	this.instance_44.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_45 = new lib.rapunzel_fringle3_img();
	this.instance_45.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_45},{t:this.instance_44},{t:this.instance_43}]}).wait(169));

	// Слой 3
	this.instance_46 = new lib.head0_1_img();
	this.instance_46.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_46).wait(169));

	// Слой 2
	this.instance_47 = new lib.head1_img();
	this.instance_47.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_48 = new lib.body4_2_img();
	this.instance_48.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_49 = new lib.lokon_curl_rap();
	this.instance_49.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_50 = new lib.lokon_curl_rap();
	this.instance_50.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_51 = new lib.lokon_curl_rap();
	this.instance_51.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_52 = new lib.lokon_curl_rap();
	this.instance_52.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_52},{t:this.instance_51},{t:this.instance_50},{t:this.instance_49},{t:this.instance_48},{t:this.instance_47}]}).wait(169));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.uhod_za_licom_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// Слой 17
	this.instance = new lib.milo();
	this.instance.setTransform(-213.6,-49.7,0.583,0.583,51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-193.4,y:-26.3},6).to({x:-213.6,y:-49.7},7).to({x:-193.4,y:-26.3},6).to({x:-213.6,y:-49.7},7).to({x:-193.4,y:-26.3},6).to({rotation:-54.3,x:-332.4,y:32.7,alpha:0.012},16).to({_off:true},1).wait(1));

	// Слой 18
	this.instance_1 = new lib.bubbles();
	this.instance_1.setTransform(-166.9,-68.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},32).wait(18));

	// Слой 16
	this.instance_2 = new lib.gubka();
	this.instance_2.setTransform(-159.4,-71.8,0.597,0.597);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(50));

	// Слой 15
	this.instance_3 = new lib.polotenca_1();
	this.instance_3.setTransform(207.5,94.2);

	this.instance_4 = new lib.balsam1();
	this.instance_4.setTransform(101.4,56.6);

	this.instance_5 = new lib.balsam3();
	this.instance_5.setTransform(34.5,75.7,0.575,0.575);

	this.instance_6 = new lib.prishedavka();
	this.instance_6.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(50));

	// Слой 14
	this.instance_7 = new lib.table_img();
	this.instance_7.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(50));

	// Слой 8
	this.instance_8 = new lib.hero_eyelashes1_img();
	this.instance_8.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(50));

	// Слой 7
	this.instance_9 = new lib.eyes_img();
	this.instance_9.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(50));

	// Слой 11
	this.instance_10 = new lib.prish1();
	this.instance_10.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_11 = new lib.prish1();
	this.instance_11.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_12 = new lib.prish1();
	this.instance_12.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_15 = new lib.prish1();
	this.instance_15.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_16 = new lib.prish1();
	this.instance_16.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_17 = new lib.prish1();
	this.instance_17.setTransform(-53,-279.5,0.887,0.887);

	this.instance_18 = new lib.prish1();
	this.instance_18.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(50));

	// Слой 10
	this.instance_19 = new lib.eyebrows_v();
	this.instance_19.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_20 = new lib.eyebrows_v();
	this.instance_20.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_21 = new lib.eyebrows_v();
	this.instance_21.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(-150,-220,0.887,0.887);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-143.5,-220,0.887,0.887);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_32 = new lib.eyebrows_v();
	this.instance_32.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19}]}).wait(50));

	// Слой 6
	this.instance_33 = new lib.hero_eyebrows1_img();
	this.instance_33.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(50));

	// Слой 5
	this.instance_34 = new lib.hero_shadow0_img();
	this.instance_34.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(50));

	// Слой 4
	this.instance_35 = new lib.hero_lips0_1_img();
	this.instance_35.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(50));

	// Слой 9
	this.instance_36 = new lib.hero_sin_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(50));

	// Слой 13
	this.instance_37 = new lib.lokon_curl_rap();
	this.instance_37.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_38 = new lib.lokon_curl_rap();
	this.instance_38.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_39 = new lib.rapunzel_fringle3_img();
	this.instance_39.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_39},{t:this.instance_38},{t:this.instance_37}]}).wait(50));

	// Слой 3
	this.instance_40 = new lib.head0_1_img();
	this.instance_40.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_40).wait(50));

	// Слой 2
	this.instance_41 = new lib.head1_img();
	this.instance_41.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_42 = new lib.body4_2_img();
	this.instance_42.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_43 = new lib.lokon_curl_rap();
	this.instance_43.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_44 = new lib.lokon_curl_rap();
	this.instance_44.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_45 = new lib.lokon_curl_rap();
	this.instance_45.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_46 = new lib.lokon_curl_rap();
	this.instance_46.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_46},{t:this.instance_45},{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41}]}).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.top_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_top6();
	this.instance.setTransform(0.3,51,0.91,0.91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ak2ImIi5luIBbmBIFylkIByABIGgIFIiiJVg");
	this.shape.setTransform(0.1,51.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.5,-4.6,99.4,111.7);
p.frameBounds = [rect];


(lib.top_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_top5();
	this.instance.setTransform(0.1,51,0.91,0.91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq3IXIDMs2IGxlbIKbEVIBXIoIpmG4g");
	this.shape.setTransform(4.9,58.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-102.3,-5,176.9,136.8);
p.frameBounds = [rect];


(lib.top_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_top4();
	this.instance.setTransform(0.2,51,0.91,0.91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqaJUICVrTIHdnUIKRC3IAyLUIoZEcg");
	this.shape.setTransform(3.4,53.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108,-5.6,180.1,146.7);
p.frameBounds = [rect];


(lib.top_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_top3();
	this.instance.setTransform(0.3,51,0.91,0.91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXIcICerHIFTlvIBkAAIJBFAIAZIJIlhDtg");
	this.shape.setTransform(4.8,49);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-103.3,-5,175.7,141);
p.frameBounds = [rect];


(lib.top_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_top2();
	this.instance.setTransform(0.6,51,0.91,0.91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnojOIFellIABAAILPDMIBhItIhUEBIz5Btg");
	this.shape.setTransform(9.4,51.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108,-5.3,185.4,146.3);
p.frameBounds = [rect];


(lib.top_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero_top1();
	this.instance.setTransform(0.5,51,0.91,0.91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlJIIIizmEICNlMIFIlRIClAAIF+G+IjZJ1g");
	this.shape.setTransform(-1.9,50.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.8,-3.5,103.8,107.7);
p.frameBounds = [rect];


(lib.subject_23_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska42();
	this.instance.setTransform(37.5,83.8);

	this.instance_1 = new lib.pricheska43();
	this.instance_1.setTransform(37.5,83.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-338.1,800,676.3);
p.frameBounds = [rect, rect];


(lib.subject_22_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska40();
	this.instance.setTransform(37.5,83.8);

	this.instance_1 = new lib.pricheska41();
	this.instance_1.setTransform(37.5,83.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-338.1,800,676.3);
p.frameBounds = [rect, rect];


(lib.subject_22_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_40();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_41();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_21_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska38();
	this.instance.setTransform(44.9,59.5);

	this.instance_1 = new lib.pricheska39();
	this.instance_1.setTransform(44.9,59.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-407.3,-362.4,814.8,725);
p.frameBounds = [rect, rect];


(lib.subject_21_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_38();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_39();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_20_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska36();
	this.instance.setTransform(37.5,45.3);

	this.instance_1 = new lib.pricheska37();
	this.instance_1.setTransform(37.5,45.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-376.6,800,753.3);
p.frameBounds = [rect, rect];


(lib.subject_19_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska34();
	this.instance.setTransform(25.3,45.3);

	this.instance_1 = new lib.pricheska35();
	this.instance_1.setTransform(25.3,45.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-412.2,-376.6,824.5,753.3);
p.frameBounds = [rect, rect];


(lib.subject_18_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska32();
	this.instance.setTransform(37.5,45.3);

	this.instance_1 = new lib.pricheska33();
	this.instance_1.setTransform(37.5,45.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-376.6,800,753.3);
p.frameBounds = [rect, rect];


(lib.subject_17_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska30();
	this.instance.setTransform(37.5,45.3);

	this.instance_1 = new lib.pricheska31();
	this.instance_1.setTransform(37.5,45.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-376.6,800,753.3);
p.frameBounds = [rect, rect];


(lib.subject_16_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska28();
	this.instance.setTransform(37.5,45.3);

	this.instance_1 = new lib.pricheska29();
	this.instance_1.setTransform(37.5,45.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-376.6,800,753.3);
p.frameBounds = [rect, rect];


(lib.subject_15_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska26();
	this.instance.setTransform(37.5,39.3);

	this.instance_1 = new lib.pricheska27();
	this.instance_1.setTransform(37.5,39.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-370.6,800,741.2);
p.frameBounds = [rect, rect];


(lib.subject_14_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska24();
	this.instance.setTransform(37.5,39.3);

	this.instance_1 = new lib.pricheska25();
	this.instance_1.setTransform(37.5,39.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-370.6,800,741.2);
p.frameBounds = [rect, rect];


(lib.subject_13_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska22();
	this.instance.setTransform(37.5,39.3);

	this.instance_1 = new lib.pricheska23();
	this.instance_1.setTransform(37.5,39.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-370.6,800,741.2);
p.frameBounds = [rect, rect];


(lib.subject_13_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_24();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_25();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_12_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska20();
	this.instance.setTransform(37.5,39.3);

	this.instance_1 = new lib.pricheska21();
	this.instance_1.setTransform(37.5,39.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-370.6,800,741.2);
p.frameBounds = [rect, rect];


(lib.subject_11_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_20();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_21();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_10_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska17();
	this.instance.setTransform(37.5,39.3);

	this.instance_1 = new lib.pricheska18();
	this.instance_1.setTransform(37.5,39.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-370.6,800,741.2);
p.frameBounds = [rect, rect];


(lib.subject_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska15();
	this.instance.setTransform(37.5,39.3);

	this.instance_1 = new lib.pricheska16();
	this.instance_1.setTransform(37.5,39.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-370.6,800,741.2);
p.frameBounds = [rect, rect];


(lib.subject_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska13();
	this.instance.setTransform(37.5,39.3);

	this.instance_1 = new lib.pricheska14();
	this.instance_1.setTransform(37.5,39.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-370.6,800,741.2);
p.frameBounds = [rect, rect];


(lib.subject_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska11_0();
	this.instance.setTransform(37.5,45.2);

	this.instance_1 = new lib.pricheska11();
	this.instance_1.setTransform(37.5,45.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-376.4,800,753);
p.frameBounds = [rect, rect];


(lib.subject_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska9();
	this.instance.setTransform(37.5,39.3);

	this.instance_1 = new lib.pricheska10();
	this.instance_1.setTransform(37.5,39.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-370.6,800,741.2);
p.frameBounds = [rect, rect];


(lib.subject_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska7();
	this.instance.setTransform(37.5,39.3);

	this.instance_1 = new lib.pricheska8();
	this.instance_1.setTransform(37.5,39.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-370.6,800,741.2);
p.frameBounds = [rect, rect];


(lib.subject_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska5();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.pricheska6();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska3();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.pricheska4();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.uhod_za_licom_3();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.uhod_za_licom_4();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.subject_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pricheska1();
	this.instance.setTransform(37.5,42.4);

	this.instance_1 = new lib.pricheska2();
	this.instance_1.setTransform(37.5,42.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-367.5,800,735.1);
p.frameBounds = [rect, rect];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(133.3,0,0.889,0.889,0,0,180,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.prev_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(0,0,0.778,0.777,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-197.4,373.2,394.9);
p.frameBounds = [rect];


(lib.portrait_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AslPLQlNmZgBpDQABpEFNmaQDikVEghaQAfAZAqggQABAfA2gIQjPCbg/DeICdg6IBkCtQAJjiBYidQAwgMAXhQQAQBMBMAJQBcDCgEDBIBninICpAyQhNkAjBhrQAcAGAcgcQAPATA2gUQEcBcDfERQFNGaABJEQgBJDlNGZQlOGbnYAAQnXAAlOmbg");
	mask.setTransform(0,10.8);

	// hero
	this.hero_1 = new lib.hero_mc();
	this.hero_1.setTransform(-102,500.5,1.742,1.742);

	this.hero_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

	// graph
	this.instance = new lib.portrait_img();
	this.instance.setTransform(-135,-171,0.9,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135,-171,270,341.1);
p.frameBounds = [rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.83,scaleY:0.83},14).to({scaleX:1,scaleY:1},15).wait(1));

	// animation
	this.waves_mc = new lib.animation_for_pointer_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.waves_mc).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-110.6,-58.2,118.6,118.6), new cjs.Rectangle(-109.3,-57.5,117.2,117.2), new cjs.Rectangle(-107.9,-56.8,115.7,115.7), new cjs.Rectangle(-106.6,-56.1,114.3,114.3), new cjs.Rectangle(-105.3,-55.4,112.9,112.9), new cjs.Rectangle(-104,-54.7,111.5,111.5), new cjs.Rectangle(-102.6,-54,110,110), new cjs.Rectangle(-101.3,-53.3,108.6,108.6), new cjs.Rectangle(-99.9,-52.6,107.2,107.2), new cjs.Rectangle(-98.6,-51.9,105.7,105.7), new cjs.Rectangle(-97.3,-51.2,104.3,104.3), new cjs.Rectangle(-95.9,-50.5,102.9,102.9), new cjs.Rectangle(-94.6,-49.8,101.5,101.5), new cjs.Rectangle(-93.3,-49.1,100,100), new cjs.Rectangle(-94.5,-49.8,101.4,101.4), new cjs.Rectangle(-95.8,-50.4,102.7,102.7), new cjs.Rectangle(-97,-51.1,104,104), new cjs.Rectangle(-98.3,-51.7,105.4,105.4), new cjs.Rectangle(-99.5,-52.4,106.7,106.7), new cjs.Rectangle(-100.7,-53,108,108), new cjs.Rectangle(-102,-53.7,109.4,109.4), new cjs.Rectangle(-103.2,-54.4,110.7,110.7), new cjs.Rectangle(-104.5,-55,112,112), new cjs.Rectangle(-105.7,-55.7,113.4,113.4), new cjs.Rectangle(-107,-56.3,114.7,114.7), new cjs.Rectangle(-108.2,-57,116,116), new cjs.Rectangle(-109.5,-57.6,117.4,117.4), new cjs.Rectangle(-110.7,-58.3,118.7,118.7), new cjs.Rectangle(-112,-59,120,120)];


(lib.options_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.bag_0 = new lib.bag_0_mc();
	this.bag_0.setTransform(-305,-262);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(-362,-227);

	this.shoes_0 = new lib.shoes_0_mc();
	this.shoes_0.setTransform(330,-90);

	this.headdress_0 = new lib.headdress_0_mc();
	this.headdress_0.setTransform(315,65);

	this.beads_0 = new lib.beads_0_mc();
	this.beads_0.setTransform(-206,48);

	this.tights_0 = new lib.tights_0_mc();
	this.tights_0.setTransform(-305,160);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-320,80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.accessory_0},{t:this.tights_0},{t:this.beads_0},{t:this.headdress_0},{t:this.shoes_0},{t:this.glasses_0},{t:this.bag_0}]}).wait(1));

	// options
	this.headdress_5 = new lib.headdress_5_mc();
	this.headdress_5.setTransform(210,0);

	this.bottom_6 = new lib.bottom_6_mc();
	this.bottom_6.setTransform(146,-105);

	this.bottom_4 = new lib.bottom_4_mc();
	this.bottom_4.setTransform(206,-105);

	this.bottom_3 = new lib.bottom_3_mc();
	this.bottom_3.setTransform(-135,-88);

	this.bottom_1 = new lib.bottom_1_mc();
	this.bottom_1.setTransform(-193,-88);

	this.top_6 = new lib.top_6_mc();
	this.top_6.setTransform(-193,-248);

	this.glasses_1 = new lib.glasses_1_mc();
	this.glasses_1.setTransform(-364,-191);

	this.glasses_2 = new lib.glasses_2_mc();
	this.glasses_2.setTransform(-364,-161);

	this.glasses_3 = new lib.glasses_3_mc();
	this.glasses_3.setTransform(-364,-105);

	this.glasses_6 = new lib.glasses_6_mc();
	this.glasses_6.setTransform(-364,18);

	this.glasses_5 = new lib.glasses_5_mc();
	this.glasses_5.setTransform(-363,-14);

	this.glasses_4 = new lib.glasses_4_mc();
	this.glasses_4.setTransform(-364,-70);

	this.accessory_1 = new lib.accessory_1_mc();
	this.accessory_1.setTransform(-380,97);

	this.bag_2 = new lib.bag_2_mc();
	this.bag_2.setTransform(-294,-211);

	this.bag_1 = new lib.bag_1_mc();
	this.bag_1.setTransform(-322,-135);

	this.top_1 = new lib.top_1_mc();
	this.top_1.setTransform(146,-247);

	this.top_3 = new lib.top_3_mc();
	this.top_3.setTransform(206,-247);

	this.top_2 = new lib.top_2_mc();
	this.top_2.setTransform(260,-247);

	this.beads_2 = new lib.beads_2_mc();
	this.beads_2.setTransform(-240,58.5);

	this.beads_1 = new lib.beads_1_mc();
	this.beads_1.setTransform(-240,87);

	this.accessory_4 = new lib.accessory_4_mc();
	this.accessory_4.setTransform(-348,85);

	this.accessory_3 = new lib.accessory_3_mc();
	this.accessory_3.setTransform(-378,210);

	this.accessory_2 = new lib.accessory_2_mc();
	this.accessory_2.setTransform(-348,186);

	this.bag_3 = new lib.bag_3_mc();
	this.bag_3.setTransform(-302,-21);

	this.headdress_4 = new lib.headdress_4_mc();
	this.headdress_4.setTransform(270,0);

	this.headdress_3 = new lib.headdress_3_mc();
	this.headdress_3.setTransform(270,70);

	this.headdress_2 = new lib.headdress_2_mc();
	this.headdress_2.setTransform(211.8,75);

	this.headdress_1 = new lib.headdress_1_mc();
	this.headdress_1.setTransform(150,72);

	this.tights_6 = new lib.tights_6_mc();
	this.tights_6.setTransform(267,160);

	this.tights_5 = new lib.tights_5_mc();
	this.tights_5.setTransform(208,160);

	this.tights_4 = new lib.tights_4_mc();
	this.tights_4.setTransform(150,160);

	this.tights_3 = new lib.tights_3_mc();
	this.tights_3.setTransform(-137,160);

	this.tights_2 = new lib.tights_2_mc();
	this.tights_2.setTransform(-196,160);

	this.tights_1 = new lib.tights_1_mc();
	this.tights_1.setTransform(-255,160);

	this.shoes_6 = new lib.shoes_6_mc();
	this.shoes_6.setTransform(370,110);

	this.shoes_5 = new lib.shoes_5_mc();
	this.shoes_5.setTransform(368,208);

	this.shoes_4 = new lib.shoes_4_mc();
	this.shoes_4.setTransform(369,21);

	this.shoes_3 = new lib.shoes_3_mc();
	this.shoes_3.setTransform(370,-71);

	this.shoes_2 = new lib.shoes_2_mc();
	this.shoes_2.setTransform(369,-162);

	this.shoes_1 = new lib.shoes_1_mc();
	this.shoes_1.setTransform(290,245);

	this.bottom_5 = new lib.bottom_5_mc();
	this.bottom_5.setTransform(260,-105);

	this.bottom_2 = new lib.bottom_2_mc();
	this.bottom_2.setTransform(-254,-88);

	this.top_5 = new lib.top_5_mc();
	this.top_5.setTransform(-135,-248);

	this.top_4 = new lib.top_4_mc();
	this.top_4.setTransform(-254,-248);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.top_4},{t:this.top_5},{t:this.bottom_2},{t:this.bottom_5},{t:this.shoes_1},{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5},{t:this.shoes_6},{t:this.tights_1},{t:this.tights_2},{t:this.tights_3},{t:this.tights_4},{t:this.tights_5},{t:this.tights_6},{t:this.headdress_1},{t:this.headdress_2},{t:this.headdress_3},{t:this.headdress_4},{t:this.bag_3},{t:this.accessory_2},{t:this.accessory_3},{t:this.accessory_4},{t:this.beads_1},{t:this.beads_2},{t:this.top_2},{t:this.top_3},{t:this.top_1},{t:this.bag_1},{t:this.bag_2},{t:this.accessory_1},{t:this.glasses_4},{t:this.glasses_5},{t:this.glasses_6},{t:this.glasses_3},{t:this.glasses_2},{t:this.glasses_1},{t:this.top_6},{t:this.bottom_1},{t:this.bottom_3},{t:this.bottom_4},{t:this.bottom_6},{t:this.headdress_5}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-414.2,-292.8,814.2,570.3);
p.frameBounds = [rect];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(-133.3,0,0.889,0.889,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346.5,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.next_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(0,0,0.778,0.777);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-303.2,-197.4,373.2,394.9);
p.frameBounds = [rect];


(lib.makeup_closet = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(260,-80);

	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(260,-80);

	this.shadows_1 = new lib.shadows_1_mc();
	this.shadows_1.setTransform(260,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_0}]}).to({state:[{t:this.lips_1}]},1).to({state:[{t:this.shadows_1}]},1).to({state:[]},1).wait(2));

	// options
	this.blush_6 = new lib.blush_6_mc();
	this.blush_6.setTransform(225,0);

	this.blush_5 = new lib.blush_5_mc();
	this.blush_5.setTransform(135,0);

	this.blush_4 = new lib.blush_4_mc();
	this.blush_4.setTransform(45,0);

	this.blush_3 = new lib.blush_3_mc();
	this.blush_3.setTransform(-45,0);

	this.blush_2 = new lib.blush_2_mc();
	this.blush_2.setTransform(-135,0);

	this.blush_1 = new lib.blush_1_mc();
	this.blush_1.setTransform(-225,0);

	this.lips_7 = new lib.lips_7_mc();
	this.lips_7.setTransform(200,-30);

	this.lips_6 = new lib.lips_6_mc();
	this.lips_6.setTransform(120,-30);

	this.lips_5 = new lib.lips_5_mc();
	this.lips_5.setTransform(40,-30);

	this.lips_4 = new lib.lips_4_mc();
	this.lips_4.setTransform(-40,-30);

	this.lips_3 = new lib.lips_3_mc();
	this.lips_3.setTransform(-120,-30);

	this.lips_2 = new lib.lips_2_mc();
	this.lips_2.setTransform(-200,-30);

	this.shadows_7 = new lib.shadows_7_mc();
	this.shadows_7.setTransform(225,-15);

	this.shadows_6 = new lib.shadows_6_mc();
	this.shadows_6.setTransform(135,-15);

	this.shadows_5 = new lib.shadows_5_mc();
	this.shadows_5.setTransform(45,-15);

	this.shadows_4 = new lib.shadows_4_mc();
	this.shadows_4.setTransform(-45,-15);

	this.shadows_3 = new lib.shadows_3_mc();
	this.shadows_3.setTransform(-135,-15);

	this.shadows_2 = new lib.shadows_2_mc();
	this.shadows_2.setTransform(-225,-15);

	this.eyelashes_6 = new lib.eyelashes_6_mc();
	this.eyelashes_6.setTransform(230,-45);

	this.eyelashes_5 = new lib.eyelashes_5_mc();
	this.eyelashes_5.setTransform(135,-45);

	this.eyelashes_4 = new lib.eyelashes_4_mc();
	this.eyelashes_4.setTransform(45,-45);

	this.eyelashes_3 = new lib.eyelashes_3_mc();
	this.eyelashes_3.setTransform(-45,-45);

	this.eyelashes_2 = new lib.eyelashes_2_mc();
	this.eyelashes_2.setTransform(-135,-45);

	this.eyelashes_1 = new lib.eyelashes_1_mc();
	this.eyelashes_1.setTransform(-230,-45);

	this.eyebrows_6 = new lib.eyebrows_6_mc();
	this.eyebrows_6.setTransform(200,-35);

	this.eyebrows_5 = new lib.eyebrows_5_mc();
	this.eyebrows_5.setTransform(120,-35);

	this.eyebrows_4 = new lib.eyebrows_4_mc();
	this.eyebrows_4.setTransform(40,-35);

	this.eyebrows_3 = new lib.eyebrows_3_mc();
	this.eyebrows_3.setTransform(-40,-35);

	this.eyebrows_2 = new lib.eyebrows_2_mc();
	this.eyebrows_2.setTransform(-120,-35);

	this.eyebrows_1 = new lib.eyebrows_1_mc();
	this.eyebrows_1.setTransform(-200,-35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]}).to({state:[{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6},{t:this.lips_7}]},1).to({state:[{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6},{t:this.shadows_7}]},1).to({state:[{t:this.eyelashes_1},{t:this.eyelashes_2},{t:this.eyelashes_3},{t:this.eyelashes_4},{t:this.eyelashes_5},{t:this.eyelashes_6}]},1).to({state:[{t:this.eyebrows_1},{t:this.eyebrows_2},{t:this.eyebrows_3},{t:this.eyebrows_4},{t:this.eyebrows_5},{t:this.eyebrows_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-265,-100,545,140);
p.frameBounds = [rect, new cjs.Rectangle(-230,-100,510,140), new cjs.Rectangle(-268,-100,548,130), new cjs.Rectangle(-260,-125,520,160), new cjs.Rectangle(-289.9,-127,581.6,181.5)];


(lib.location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(-64.1,82.1,0.75,0.75,-30,0,0,-0.2,0.1);
	this.pointer_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.pointer_1).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// decor
	this.instance = new lib.location_2_4_mc();
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// graph
	this.instance_1 = new lib.location_0_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(3));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EgjJAVGMAAAgqLMBGTAAAMAAAAqLg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-225,-135,450,270);
p.frameBounds = [rect, new cjs.Rectangle(-230,-135,460,298.6), new cjs.Rectangle(-225,-135,450,270)];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.hero_main_mc();
	this.instance.setTransform(191.4,21.4,0.537,0.537,0,0,0,2.6,2.5);

	this.instance_1 = new lib.animation_hero_main_mc();
	this.instance_1.setTransform(190,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

	// decor
	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(8.1,67.1,0.75,0.75,0,30,-150,-0.2,0.1);
	this.pointer_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.pointer_1).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// decor
	this.instance_2 = new lib.location_2_3_mc();
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// graph
	this.instance_3 = new lib.location_0_3_mc();
	this.instance_3.setTransform(0,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(3));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A0SQaMAAAggzMAolAAAMAAAAgzg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-105,260,210);
p.frameBounds = [rect, new cjs.Rectangle(-140,-178.7,426.8,400), new cjs.Rectangle(-130,-178.7,416.8,400)];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.hero_main_mc();
	this.instance.setTransform(211.4,21.4,0.537,0.537,0,0,0,2.6,2.5);

	this.instance_1 = new lib.animation_hero_main_mc();
	this.instance_1.setTransform(210,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

	// decor
	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(23.1,88.1,0.75,0.75,0,30,-150,-0.2,0.1);
	this.pointer_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.pointer_1).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// decor
	this.instance_2 = new lib.location_2_2_mc();
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// graph
	this.instance_3 = new lib.location_0_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(3));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A5wV4MAAAgrvMAzhAAAMAAAArvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-140,330,280);
p.frameBounds = [rect, new cjs.Rectangle(-170,-178.7,476.8,400), new cjs.Rectangle(-165,-178.7,471.8,400)];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.hero_main_mc();
	this.instance.setTransform(211.4,21.4,0.537,0.537,0,0,0,2.6,2.5);

	this.instance_1 = new lib.animation_hero_main_mc();
	this.instance_1.setTransform(210,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

	// decor
	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(31.1,86.1,0.75,0.75,0,30,-150,-0.2,0.1);
	this.pointer_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.pointer_1).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// decor
	this.instance_2 = new lib.location_2_1_mc();
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// graph
	this.instance_3 = new lib.location_0_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(3));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4/UTMAAAgolMAx/AAAMAAAAolg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-130,320,260);
p.frameBounds = [rect, rect=new cjs.Rectangle(-160,-178.7,466.8,400), rect];


(lib.indicator_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuqCLQg2ABgngmQglgmgBg2QABg0AlgnQAnglA2gBIdqAAQA1ABAmAlQAnAngBA0QABA2gnAmQgmAmg1gBg");
	mask.setTransform(109,14);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(110.1,-19.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,2,216,26);
p.frameBounds = [rect];


(lib.hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_hint_filter_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero
	this.hero_1 = new lib.hero_mc();
	this.hero_1.setTransform(281.7,298,0.729,0.729,0,0,0,-25.1,-23.3);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1).to({regX:-25,scaleX:0.85,scaleY:0.85,x:258.7,y:340.1},0).wait(2).to({regX:-25.1,scaleX:0.73,scaleY:0.73,x:271.7,y:298},0).wait(1).to({regX:-25,scaleX:0.85,scaleY:0.85,x:258.7,y:340.1},0).wait(1));

	// hero
	this.portrait_mc = new lib.portrait_mc();
	this.portrait_mc.setTransform(590,260);

	this.timeline.addTween(cjs.Tween.get(this.portrait_mc).wait(5));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.instance_1 = new lib.background_5_img();
	this.instance_1.setTransform(-200,0);

	this.instance_2 = new lib.background_6_img();
	this.instance_2.setTransform(-200,0);

	this.instance_3 = new lib.background_7_img();
	this.instance_3.setTransform(-200,0);

	this.instance_4 = new lib.background_8_img();
	this.instance_4.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,1412.8);
p.frameBounds = [rect, rect, rect, rect, rect];


(lib.gubka2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bubbles();

	this.instance_1 = new lib.gubka();
	this.instance_1.setTransform(7.6,-3.1,0.597,0.597);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.6,-60.9,131.2,121.8);
p.frameBounds = [rect];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.options_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-414.2,-292.8,814.2,570.3);
p.frameBounds = [rect];


(lib.bodyDressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.makeup_closet();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-265,-100,545,140);
p.frameBounds = [rect];


(lib.animation_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_149 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(149).call(this.frame_149).wait(1));

	// animation
	this.instance = new lib.hint_filter_mc();
	this.instance.setTransform(0.5,0.5,1,1,0,0,0,0.5,0.5);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({alpha:1},10).wait(70).to({alpha:0.012},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1200,0,3200,600);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_2_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.instance = new lib.copyright_1_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// button_0
	this.button_0_mc = new lib.radio_button_1_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.button_0_mc).wait(1));

	// button_1
	this.button_1_mc = new lib.radio_button_1_1_mc();
	this.button_1_mc.setTransform(0,40);

	this.timeline.addTween(cjs.Tween.get(this.button_1_mc).wait(1));

	// button_2
	this.button_2_mc = new lib.radio_button_1_2_mc();
	this.button_2_mc.setTransform(0,80);

	this.timeline.addTween(cjs.Tween.get(this.button_2_mc).wait(1));

	// button_3
	this.button_3_mc = new lib.radio_button_1_3_mc();
	this.button_3_mc.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get(this.button_3_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.radio_button_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = true;
		this.mouseChildren = true;
		/*
		
		*/
		var container_mc = this.body_mc;
		container_mc.gotoAndStop(0);
		container_mc.mouseEnabled = true;
		container_mc.mouseChildren = true;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _totalButtons_num = Number(container_mc.numChildren);
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			_updateValueFunc(value_num);
		}
		/*
		
		*/
		this.getValueFunc = function()
		{
			return _getValueFunc();
		}
		/*
		
		*/
		function _updateButtonsFunc()
		{
			/*
			
			*/
			var button_mc;
			var i = 0;
			/*
			
			*/
			while(i < _totalButtons_num)
			{
				/*
				
				*/
				if(container_mc["button_" + i + "_mc"])
				{
					/*
					
					*/
					button_mc = container_mc["button_" + i + "_mc"];
					button_mc.gotoAndStop(0);
					button_mc.name = "button_" + i + "_mc";
					/*
					
					*/
					if(i == _value_num)
					{
						/*
						
						*/
						button_mc.mouseEnabled = false;
						button_mc.mouseChildren = false;
						button_mc.cursor = "default";
						button_mc.removeEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(1);
						}
					}
					else
					{
						/*
						
						*/
						button_mc.mouseEnabled = true;
						button_mc.mouseChildren = true;
						button_mc.cursor = "pointer";
						button_mc.addEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(0);
						}
					}
				}
				/*
				
				*/
				i++;
			}
		}
		/*
		
		*/
		function _onClickButtonMcFunc(event)
		{
			var current_mc = event.currentTarget;
			var temp_arr = current_mc.name.split("_");
			_updateValueFunc(temp_arr[1]);
		}
		/*
		 
		*/
		function _updateValueFunc(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			if(value_num < 0)
			{
				value_num = 0;
			}
			else if(value_num >= _totalButtons_num)
			{
				value_num = Number(_totalButtons_num - 1);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateButtonsFunc();
			/*
			
			*/
			var user_event = new createjs.Event("change_radio_button");
			user_event.numberValue = _value_num;
			_that.dispatchEvent(user_event);
		}
		/*
		
		*/
		function _getValueFunc()
		{
			return _value_num;
		}
		/*
		
		*/
		_updateButtonsFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.radio_button_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.GravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		var body_mc = this.body_mc;
		body_mc.gotoAndStop(0);
		var example_mc = body_mc.example_mc;
		example_mc.gotoAndStop(0);
		example_mc.visible = false;
		/*
		переменные
		*/
		var _that = this;
		var _particleMaxSpeed_num = 4;
		var _particleFadeSpeed_num = 0.01;
		var _particleTotal_num = 25;
		var _particleRange_num = 100;
		var _gravity_num = 0.4;
		/*
		функция добавления частиц
		*/
		function _createExplosionFunc()
		{
			/*
			
			*/
			var particle_mc;
			var i = 0;
			/*
			
			*/
			while (i < _particleTotal_num)
			{
				/*
				
				*/
				var particle_mc = new lib.ParticleGravityExplosionMC();
				body_mc.addChild(particle_mc);
				particle_mc.gotoAndStop(0);
				particle_mc.gotoAndStop(Math.floor(Math.random() * particle_mc.totalFrames));
				particle_mc.x = 0;
				particle_mc.y = 0;
				particle_mc.rotation = Math.random() * 360;
				particle_mc.alpha = Math.random() * (1 - 0.5) + 0.5;
				/*
				
				*/
				particle_mc.boundyLeft_num = - _particleRange_num;
				particle_mc.boundyTop_num = - _particleRange_num;
				particle_mc.boundyRight_num = _particleRange_num;
				particle_mc.boundyBottom_num = _particleRange_num;
				/*
				
				*/
				particle_mc.speedX_num = Math.random() * _particleMaxSpeed_num - Math.random() * _particleMaxSpeed_num;
				particle_mc.speedY_num = Math.random() * _particleMaxSpeed_num - (Math.random() * _particleMaxSpeed_num);
				particle_mc.speedX_num *= _particleMaxSpeed_num;
				particle_mc.speedY_num *= _particleMaxSpeed_num;
				/*
				
				*/
				particle_mc.fadeSpeed_num = Math.random() * _particleFadeSpeed_num;
				/*
				
				*/
				particle_mc.addEventListener("tick", _onTickParticleFunc, false);
				/*
				
				*/
				i++;
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickParticleFunc(event)
		{
			/*
			получаем частицу
			*/
			var target_mc = event.target;
			//target_mc.gotoAndStop(0);
			/*
			
			*/
			target_mc.alpha -= target_mc.fadeSpeed_num;
			target_mc.x += target_mc.speedX_num;
			target_mc.y += target_mc.speedY_num;
			/*
			
			*/
			if(target_mc.speedY_num < _particleMaxSpeed_num)
			{
				target_mc.speedY_num += _gravity_num;
			}
			/*
			
			*/
			if (target_mc.alpha <= 0 ||	target_mc.x < target_mc.boundyLeft_num || target_mc.x > target_mc.boundyRight_num || target_mc.y < target_mc.boundyTop_num || target_mc.y > target_mc.boundyBottom_num)
			{
				/*
				
				*/
				target_mc.parent.removeChild(target_mc);
				/*
				
				*/
				_particleTotal_num--;
				if(_particleTotal_num <= 0)
				{
					_that.parent.removeChild(_that);
				}
			}
		}
		/*
		запускаем
		*/
		_createExplosionFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.gravity_explosion_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.blinking_light_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		/*
		
		*/
		var _body_mc = this.body_mc;
		_body_mc.gotoAndStop(0);
		_body_mc.visible = false;
		/*
		
		*/
		var timeOut_id = setTimeout(_startAnimationBlinkingLightFunc, Math.random() * 2000);
		function _startAnimationBlinkingLightFunc()
		{
			/*
			
			*/
			clearTimeout(timeOut_id);
			/*
			
			*/
			_body_mc.play();
			_body_mc.visible = true;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.blinking_light_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.sound_1_mc();

	this.instance_1 = new lib.sound_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApNOEQhXgBg9g9Qg9g+gBhWIAA1jQABhWA9g+QA9g9BXgBISbAAQBWABA+A9QA9A+ABBWIAAVjQgBBWg9A+Qg+A9hWABg");
	this.shape.setTransform(0,-9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect, rect, rect, rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(0,0,0.909,0.909);

	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:0.909,scaleY:0.909,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-372.6,-230.8,472.7,461.7);
p.frameBounds = [rect, new cjs.Rectangle(-110,-40,220,80), new cjs.Rectangle(-100,-36.3,200,72.7), new cjs.Rectangle(-110,-40,220,80)];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.free_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.RedirectScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.redirect_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_mc = new lib.preloader_5_mc();
	this.logo_mc.setTransform(400,260);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(1));

	// play
	this.play_mc = new lib.preloader_12_mc();
	this.play_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_9_mc();
	this.indicator_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,920);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(400,820,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(590,550,0.727,0.727);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(710,510);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.play_btn},{t:this.instruction_btn},{t:this.credits_btn},{t:this.freeGames_mc},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// title
	this.instance = new lib.animation_title_mc();
	this.instance.setTransform(400,290);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.lower_shadow_mc();
	this.instance_1.setTransform(-200,400);
	this.instance_1.alpha = 0.301;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.background_1_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-190.8,1262.7,1191.9);
p.frameBounds = [rect];


(lib.uhod_za_licom_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_103 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(103).call(this.frame_103).wait(1));

	// Слой 18
	this.instance = new lib.gubka2();
	this.instance.setTransform(-166.9,-68.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-128.9,y:-107.6},8).to({x:-114,y:-73.5},6).to({x:-123.5,y:-115.5},7).to({x:-56.1,y:-144.5},5).to({x:6.9,y:-109.5},6).to({x:17.2,y:-68.6},8).to({x:8.2,y:-105.6},10).to({x:-58.8,y:-235.6},10).to({x:-3.3,y:-265.6},9).to({x:-123.5,y:-274},10).to({x:-59.5,y:-293.4},10).to({x:198.5,y:-106.4,alpha:0.012},13).to({_off:true},1).wait(1));

	// Слой 16
	this.instance_1 = new lib.bubblescopy();
	this.instance_1.setTransform(-135.6,-103.9,1.5,1.5,-94.3,0,0,-3.9,4.2);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(8).to({_off:false},0).wait(96));

	// Слой 19
	this.instance_2 = new lib.bubblescopy();
	this.instance_2.setTransform(-52.2,-149.9,1.5,1.5,1.2,0,0,-3.9,4.2);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(24).to({_off:false},0).wait(80));

	// Слой 20
	this.instance_3 = new lib.bubblescopy();
	this.instance_3.setTransform(36.2,-109.8,1.5,1.5,80.5,0,0,-3.9,4.2);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(33).to({_off:false},0).wait(71));

	// Слой 21
	this.instance_4 = new lib.bubblescopy();
	this.instance_4.setTransform(-12.1,-263.8,1.5,1.5,24,0,0,-4,4.2);

	this.instance_5 = new lib.bubblescopy();
	this.instance_5.setTransform(-87.6,-277.9,1.5,1.5,-14.7,0,0,-4,4.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_5},{t:this.instance_4}]},68).wait(36));

	// Слой 15
	this.instance_6 = new lib.polotenca_1();
	this.instance_6.setTransform(207.5,94.2);

	this.instance_7 = new lib.balsam1();
	this.instance_7.setTransform(101.4,56.6);

	this.instance_8 = new lib.balsam3();
	this.instance_8.setTransform(34.5,75.7,0.575,0.575);

	this.instance_9 = new lib.prishedavka();
	this.instance_9.setTransform(-74.4,119,0.462,0.462,69.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(104));

	// Слой 14
	this.instance_10 = new lib.table_img();
	this.instance_10.setTransform(-437.5,87.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(104));

	// Слой 8
	this.instance_11 = new lib.hero_eyelashes1_img();
	this.instance_11.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(104));

	// Слой 7
	this.instance_12 = new lib.eyes_img();
	this.instance_12.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(104));

	// Слой 11
	this.instance_13 = new lib.prish1();
	this.instance_13.setTransform(-97.4,-102.5,0.616,0.616);

	this.instance_14 = new lib.prish1();
	this.instance_14.setTransform(-40.1,-236.4,0.641,0.641);

	this.instance_15 = new lib.prish1();
	this.instance_15.setTransform(27.3,-85.2,0.641,0.641);

	this.instance_16 = new lib.prish1();
	this.instance_16.setTransform(15.8,-116.2,0.887,0.887);

	this.instance_17 = new lib.prish1();
	this.instance_17.setTransform(-132.8,-85.6,0.616,0.616);

	this.instance_18 = new lib.prish1();
	this.instance_18.setTransform(-125.7,-121.1,0.887,0.887);

	this.instance_19 = new lib.prish1();
	this.instance_19.setTransform(0.7,-250.7,0.887,0.887);

	this.instance_20 = new lib.prish1();
	this.instance_20.setTransform(-53,-279.5,0.887,0.887);

	this.instance_21 = new lib.prish1();
	this.instance_21.setTransform(-88.7,-245.8,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(104));

	// Слой 10
	this.instance_22 = new lib.eyebrows_v();
	this.instance_22.setTransform(64.1,-217.4,0.887,0.887,0,51.5,-128.5);

	this.instance_23 = new lib.eyebrows_v();
	this.instance_23.setTransform(59.9,-215.2,0.887,0.887,0,51.5,-128.5);

	this.instance_24 = new lib.eyebrows_v();
	this.instance_24.setTransform(55.7,-219.2,0.887,0.887,0,0,180);

	this.instance_25 = new lib.eyebrows_v();
	this.instance_25.setTransform(49.2,-219.2,0.887,0.887,0,0,180);

	this.instance_26 = new lib.eyebrows_v();
	this.instance_26.setTransform(61.2,-221.4,0.887,0.887,0,28.2,-151.8);

	this.instance_27 = new lib.eyebrows_v();
	this.instance_27.setTransform(56,-224.9,0.887,0.887,0,21.7,-158.3);

	this.instance_28 = new lib.eyebrows_v();
	this.instance_28.setTransform(49.7,-227.3,0.887,0.887,0,0,180);

	this.instance_29 = new lib.eyebrows_v();
	this.instance_29.setTransform(-158.4,-218.3,0.887,0.887,-51.5);

	this.instance_30 = new lib.eyebrows_v();
	this.instance_30.setTransform(-154.1,-216.1,0.887,0.887,-51.5);

	this.instance_31 = new lib.eyebrows_v();
	this.instance_31.setTransform(-150,-220,0.887,0.887);

	this.instance_32 = new lib.eyebrows_v();
	this.instance_32.setTransform(-143.5,-220,0.887,0.887);

	this.instance_33 = new lib.eyebrows_v();
	this.instance_33.setTransform(-155.5,-222.3,0.887,0.887,-28.2);

	this.instance_34 = new lib.eyebrows_v();
	this.instance_34.setTransform(-150.2,-225.8,0.887,0.887,-21.7);

	this.instance_35 = new lib.eyebrows_v();
	this.instance_35.setTransform(-144,-228.2,0.887,0.887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22}]}).wait(104));

	// Слой 6
	this.instance_36 = new lib.hero_eyebrows1_img();
	this.instance_36.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(104));

	// Слой 5
	this.instance_37 = new lib.hero_shadow0_img();
	this.instance_37.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(104));

	// Слой 4
	this.instance_38 = new lib.hero_lips0_1_img();
	this.instance_38.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(104));

	// Слой 9
	this.instance_39 = new lib.hero_sin_img();
	this.instance_39.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(104));

	// Слой 13
	this.instance_40 = new lib.lokon_curl_rap();
	this.instance_40.setTransform(79.8,-259.8,0.887,0.887,0,-4.5,175.5,10,-211.9);

	this.instance_41 = new lib.lokon_curl_rap();
	this.instance_41.setTransform(-177.9,-259.8,0.887,0.887,4.5,0,0,9.9,-211.9);

	this.instance_42 = new lib.rapunzel_fringle3_img();
	this.instance_42.setTransform(-200,-409.8,1.414,1.556);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_42},{t:this.instance_41},{t:this.instance_40}]}).wait(104));

	// Слой 3
	this.instance_43 = new lib.head0_1_img();
	this.instance_43.setTransform(-199.8,-402.2,1.019,1.019);

	this.timeline.addTween(cjs.Tween.get(this.instance_43).wait(104));

	// Слой 2
	this.instance_44 = new lib.head1_img();
	this.instance_44.setTransform(-199.8,-402.2,1.019,1.019);

	this.instance_45 = new lib.body4_2_img();
	this.instance_45.setTransform(-298.1,-59.9,3.474,3.474);

	this.instance_46 = new lib.lokon_curl_rap();
	this.instance_46.setTransform(31.3,-300.9,1.386,1.386,0,1.8,-178.2,2.7,-215.6);

	this.instance_47 = new lib.lokon_curl_rap();
	this.instance_47.setTransform(52.5,-304.3,1.386,1.386,0,-6.5,173.5,2.8,-215.5);

	this.instance_48 = new lib.lokon_curl_rap();
	this.instance_48.setTransform(-124.1,-329.2,1.386,1.386,-1.8,0,0,2.8,-215.6);

	this.instance_49 = new lib.lokon_curl_rap();
	this.instance_49.setTransform(-145.5,-332.7,1.386,1.386,6.5,0,0,2.7,-215.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_49},{t:this.instance_48},{t:this.instance_47},{t:this.instance_46},{t:this.instance_45},{t:this.instance_44}]}).wait(104));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-437.5,-409.8,800,735.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logotype_mc();
	this.logo_btn.setTransform(100,575.1,0.529,0.529,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();
	this.heroes_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,1412.8);
p.frameBounds = [rect];


(lib.mirror_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.c1_img();
	this.instance.setTransform(227,53.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.blinking_light_3_mc();
	this.instance_1.setTransform(110,-263,0.75,0.75);

	this.instance_2 = new lib.blinking_light_3_mc();
	this.instance_2.setTransform(1,157,0.75,0.75);

	this.instance_3 = new lib.blinking_light_3_mc();
	this.instance_3.setTransform(-207,-50,0.75,0.75);

	this.instance_4 = new lib.blinking_light_3_mc();
	this.instance_4.setTransform(208,-159,0.75,0.75);

	this.instance_5 = new lib.blinking_light_3_mc();
	this.instance_5.setTransform(-109,-262,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// graph
	this.instance_6 = new lib.mirror_img();
	this.instance_6.setTransform(-421,-285);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-421,-308,842,593);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// location_4
	this.location_4 = new lib.location_1_mc();
	this.location_4.setTransform(-376,15);

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(1));

	// location_1
	this.location_1 = new lib.location_2_mc();
	this.location_1.setTransform(-140,-7);

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(1));

	// location_2
	this.location_2 = new lib.location_3_mc();
	this.location_2.setTransform(90,33);

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(1));

	// location_3
	this.location_3 = new lib.location_4_mc();
	this.location_3.setTransform(360,7);

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-536,-147,1121,292);
p.frameBounds = [rect];


(lib.indicator_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_1_mc();
	this.indicator_mc.setTransform(-110,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-47,280,87);
p.frameBounds = [rect];


(lib.filters_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hint
	this.instance = new lib.animation_hint_filter_mc();
	this.instance.setTransform(-105,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(50));

	// animation
	this.instance_1 = new lib.filters_body_open_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:0.801},19).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-164.5,239.5,189.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_container_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.exit_mc = new lib.filters_exit_mc();
	this.exit_mc.setTransform(0,-145);

	this.open_mc = new lib.filters_open_mc();
	this.open_mc.setTransform(0,-155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.open_mc},{t:this.exit_mc}]}).wait(1));

	// title
	this.instance = new lib.corner_filters_mc();
	this.instance.setTransform(118,-58,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// filters
	this.filters_mc = new lib.radio_button_1_mc();
	this.filters_mc.setTransform(-120,-65);

	this.timeline.addTween(cjs.Tween.get(this.filters_mc).wait(1));

	// bg
	this.instance_1 = new lib.filters_bg_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-319.5,395.3,449.5);
p.frameBounds = [rect];


(lib.filters_animation_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{open:0,exit:9});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(10).call(this.frame_19).wait(1));

	// animation
	this.filters_container_mc = new lib.filters_container_mc();
	this.filters_container_mc.setTransform(400,730);

	this.timeline.addTween(cjs.Tween.get(this.filters_container_mc).to({y:450},9).to({y:730},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(205.5,410.5,395.3,449.5);
p.frameBounds = [rect, new cjs.Rectangle(205.5,379.4,395.3,449.5), new cjs.Rectangle(205.5,348.3,395.3,449.5), new cjs.Rectangle(205.5,317.2,395.3,449.5), new cjs.Rectangle(205.5,286.1,395.3,449.5), new cjs.Rectangle(205.5,255,395.3,449.5), new cjs.Rectangle(205.5,223.9,395.3,449.5), new cjs.Rectangle(205.5,192.7,395.3,449.5), new cjs.Rectangle(205.5,161.6,395.3,449.5), new cjs.Rectangle(205.5,130.5,395.3,449.5), new cjs.Rectangle(205.5,158.5,395.3,449.5), new cjs.Rectangle(205.5,186.5,395.3,449.5), new cjs.Rectangle(205.5,214.5,395.3,449.5), new cjs.Rectangle(205.5,242.5,395.3,449.5), new cjs.Rectangle(205.5,270.5,395.3,449.5), new cjs.Rectangle(205.5,298.5,395.3,449.5), new cjs.Rectangle(205.5,326.5,395.3,449.5), new cjs.Rectangle(205.5,354.5,395.3,449.5), new cjs.Rectangle(205.5,382.5,395.3,449.5), new cjs.Rectangle(205.5,410.5,395.3,449.5)];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc();
	this.next_mc.setTransform(120,-700);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-120,-700);

	this.set_2 = new lib.set_0_mc();
	this.set_2.setTransform(0,-700);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_2},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-414.2,-897.4,814.2,1175);
p.frameBounds = [rect];


(lib.dressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc();
	this.next_mc.setTransform(330,0);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-330,0);

	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-600);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_1},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-650,800,847.5);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// decor
	this.instance = new lib.decor_locations_mc();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance_1 = new lib.lower_shadow_mc();
	this.instance_1.setTransform(-200,400);
	this.instance_1.alpha = 0.602;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.background_2_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-280.8,1265.3,1161.9);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// filters
	this.filters_animation_mc = new lib.filters_animation_mc();

	this.timeline.addTween(cjs.Tween.get(this.filters_animation_mc).wait(1));

	// btn
	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(100,700);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(580,700,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(700,500);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.playAgain_btn = new lib.again_btn();
	this.playAgain_btn.setTransform(100,500);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.again_btn(), 3);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(530,540);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(270,540);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.prev_mc},{t:this.next_mc},{t:this.playAgain_btn},{t:this.photo_btn},{t:this.freeGames_mc},{t:this.facebook_btn}]}).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(720,-200,0.923,0.923);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(80,-200,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.102;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();
	this.photoContainer_mc.setTransform(0,402.9,1,1,0,0,0,0,402.9);

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-319.9,1262.7,1732.8);
p.frameBounds = [rect];


(lib.quest_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.instance}]}).wait(1));

	// objects
	this.hero_1 = new lib.hero_mc();
	this.hero_1.setTransform(360,318,0.741,0.741);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_1_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-14.2,-597.4,814.2,1193.1);
p.frameBounds = [rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(140.1,485.1,1,1,0,-75,105,0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{regY:0.1,skewX:-75,skewY:105,x:140.1,y:485.1,rotation:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:452,y:485,rotation:15}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:225,y:160,rotation:15}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:495,y:520,rotation:15}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:-15,skewY:165,x:590,y:480,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:-30,skewY:150,x:580,y:240,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:-34.7,skewY:145.3,x:547,y:435,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0.1,skewX:-75,skewY:105,x:657.1,y:500.1,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:240,y:90,rotation:-30}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:-75,skewY:105,x:670,y:510,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:15,skewY:-165,x:550,y:130,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:-53.8,skewY:126.2,x:350,y:510,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regY:0,skewX:45,skewY:-135,x:320,y:47,rotation:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_5_mc();
	this.object_2.setTransform(195,319.9,0.798,0.797,123.2,0,0,-0.1,0.1);

	this.object_3 = new lib.arrow_6_mc();
	this.object_3.setTransform(600.2,290.1,0.798,0.797,0,-150,30,0.2,0.1);

	this.object_12 = new lib.arrow_7_mc();
	this.object_12.setTransform(230,225,0.881,0.881,0,0,180);

	this.object_15 = new lib.arrow_8_mc();
	this.object_15.setTransform(560,225,0.881,0.881);

	this.object_19 = new lib.arrow_9_mc();
	this.object_19.setTransform(605,335.1,0.798,0.797,-60,0,0,-0.1,0);

	this.object_20 = new lib.arrow_10_mc();
	this.object_20.setTransform(520.1,280.1,0.798,0.797,-75,0,0,-0.1,0.1);

	this.object_21 = new lib.arrow_11_mc();
	this.object_21.setTransform(225,270,0.798,0.798,0,75,-105);

	this.object_22 = new lib.arrow_12_mc();
	this.object_22.setTransform(217,320,0.695,0.695,0,90,-90,0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_12}]},8).to({state:[]},1).to({state:[{t:this.object_15}]},2).to({state:[]},1).to({state:[{t:this.object_19}]},3).to({state:[{t:this.object_20}]},1).to({state:[{t:this.object_21}]},1).to({state:[{t:this.object_22}]},1).to({state:[]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:396,y:530}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:396,y:185}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:396,y:50}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:396,y:280}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_3_mc();
	this.object_1.setTransform(185.3,507.8);

	this.object_4 = new lib.object_4_3_mc();
	this.object_4.setTransform(479,462);

	this.object_5 = new lib.object_5_3_mc();
	this.object_5.setTransform(396,260);

	this.object_6 = new lib.object_6_3_mc();
	this.object_6.setTransform(522,503);

	this.object_7 = new lib.object_7_3_mc();
	this.object_7.setTransform(396,260);

	this.object_8 = new lib.object_8_3_mc();
	this.object_8.setTransform(563,463);

	this.object_9 = new lib.object_9_3_mc();
	this.object_9.setTransform(396,260);

	this.object_10 = new lib.object_10_3_mc();
	this.object_10.setTransform(509,487);

	this.object_11 = new lib.object_11_3_mc();
	this.object_11.setTransform(394,300);

	this.object_13 = new lib.object_13_3_mc();
	this.object_13.setTransform(661,527);

	this.object_14 = new lib.object_14_3_mc();
	this.object_14.setTransform(268,76);

	this.object_16 = new lib.object_16_3_mc();
	this.object_16.setTransform(666,535);

	this.object_17 = new lib.object_17_3_mc();
	this.object_17.setTransform(531,124);

	this.object_18 = new lib.object_18_3_mc();
	this.object_18.setTransform(332.5,523.5);

	this.object_23 = new lib.object_23_3_mc();
	this.object_23.setTransform(387,60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_4}]},2).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[{t:this.object_11}]},1).to({state:[]},1).to({state:[{t:this.object_13}]},1).to({state:[{t:this.object_14}]},1).to({state:[]},1).to({state:[{t:this.object_16}]},1).to({state:[{t:this.object_17}]},1).to({state:[{t:this.object_18}]},1).to({state:[]},1).to({state:[{t:this.object_23}]},4).wait(1));

	// hero
	this.hero_1 = new lib.hero_for_makeup2();
	this.hero_1.setTransform(400.5,217.4,3.47,3.47,0,0,0,61.1,-301.7);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(23));

	// objects
	this.subject_1 = new lib.subject_1_3_mc();
	this.subject_1.setTransform(403.8,372.2);

	this.subject_2 = new lib.subject_2_3_mc();
	this.subject_2.setTransform(403.8,372.2);

	this.subject_3 = new lib.subject_3_3_mc();
	this.subject_3.setTransform(403.8,372.2);

	this.subject_4 = new lib.subject_4_3_mc();
	this.subject_4.setTransform(403.8,375.3);

	this.subject_5 = new lib.subject_5_3_mc();
	this.subject_5.setTransform(403.8,375.3);

	this.subject_6 = new lib.subject_6_3_mc();
	this.subject_6.setTransform(403.8,369.4);

	this.subject_7 = new lib.pricheska12();
	this.subject_7.setTransform(441.3,414.5);

	this.subject_8 = new lib.subject_8_3_mc();
	this.subject_8.setTransform(403.8,375.3);

	this.subject_9 = new lib.subject_9_3_mc();
	this.subject_9.setTransform(403.8,375.3);

	this.subject_10 = new lib.subject_10_3_mc();
	this.subject_10.setTransform(403.8,375.3);

	this.subject_11 = new lib.pricheska19();
	this.subject_11.setTransform(441.3,414.5);

	this.subject_12 = new lib.subject_12_3_mc();
	this.subject_12.setTransform(403.8,375.3);

	this.subject_13 = new lib.subject_13_3_mc();
	this.subject_13.setTransform(403.8,375.3);

	this.subject_14 = new lib.subject_14_3_mc();
	this.subject_14.setTransform(403.8,375.3);

	this.subject_15 = new lib.subject_15_3_mc();
	this.subject_15.setTransform(403.8,375.3);

	this.subject_16 = new lib.subject_16_3_mc();
	this.subject_16.setTransform(403.8,369.2);

	this.subject_17 = new lib.subject_17_3_mc();
	this.subject_17.setTransform(403.8,369.2);

	this.subject_18 = new lib.subject_18_3_mc();
	this.subject_18.setTransform(403.8,369.2);

	this.subject_19 = new lib.subject_19_3_mc();
	this.subject_19.setTransform(416,369.2);

	this.subject_20 = new lib.subject_20_3_mc();
	this.subject_20.setTransform(403.8,369.2);

	this.subject_21 = new lib.subject_21_3_mc();
	this.subject_21.setTransform(396.4,355.1);

	this.subject_22 = new lib.subject_22_3_mc();
	this.subject_22.setTransform(403.8,330.8);

	this.subject_23 = new lib.subject_23_3_mc();
	this.subject_23.setTransform(403.8,330.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.subject_20}]},1).to({state:[{t:this.subject_21}]},1).to({state:[{t:this.subject_22}]},1).to({state:[{t:this.subject_23}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(3.8,-329.4,800,1069.1);
p.frameBounds = [rect, rect, rect, rect=new cjs.Rectangle(3.8,-329.4,800,1075.3), rect, rect, new cjs.Rectangle(3.8,-139,800,884.9), rect=new cjs.Rectangle(3.8,-329.4,800,1075.3), rect, rect, new cjs.Rectangle(3.8,-139,800,884.9), rect=new cjs.Rectangle(3.8,-329.4,800,1075.3), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(3.8,-329.4,824.5,1075.3), new cjs.Rectangle(3.8,-329.4,800,1075.3), new cjs.Rectangle(-11,-329.4,814.8,1046.9), rect=new cjs.Rectangle(3.8,-329.4,800,998.3), rect];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.instance}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_1_mc.setTransform(400,500);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgIkAh0MAAAg0nIAeAAIAAgfMA0nAAAMAAAA1Gg");
	mask.setTransform(285,216.5);

	// objects
	this.hero_1 = new lib.hero_for_makeup();
	this.hero_1.setTransform(251,996,2.5,2.5);

	this.hero_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

	// decor
	this.instance_1 = new lib.mirror_mc();
	this.instance_1.setTransform(400,315);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-21,-329.4,842,1026.9);
p.frameBounds = [rect];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(138,465,1,1,45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:45,x:138,y:465,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:640,y:455,skewX:-60,skewY:120,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,x:360,y:515,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:15,x:294,y:306,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:37,x:357.1,y:139.1,skewX:0,skewY:0,regX:0.1,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:485,y:305,skewX:-15,skewY:165,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:15,x:440,y:495,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:575,y:480,skewX:-15,skewY:165,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:60,x:196,y:477,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:-45,x:318,y:285,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,x:310,y:510,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:650,y:450,skewX:15,skewY:-165,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:-30,x:335,y:300,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:15,x:395,y:505,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:450.1,y:325.1,skewX:-30,skewY:150,regX:0,regY:0.1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:553,y:479,skewX:-30,skewY:150,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:-15,x:340,y:362,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_1_mc();
	this.object_2.setTransform(291,345.1,0.746,0.746,45,0,0,0.1,0.1);

	this.object_5 = new lib.arrow_2_mc();
	this.object_5.setTransform(396,210,0.746,0.746);

	this.object_11 = new lib.arrow_3_mc();
	this.object_11.setTransform(480,165,0.798,0.798,0,0,180);

	this.object_13 = new lib.arrow_4_mc();
	this.object_13.setTransform(470,115,0.798,0.798,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},2).to({state:[]},1).to({state:[{t:this.object_11}]},5).to({state:[]},1).to({state:[{t:this.object_13}]},1).to({state:[]},1).wait(11));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:396,y:470}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:396,y:70}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:396,y:320}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:396,y:130}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:396,y:470}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:396,y:70}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_1_mc();
	this.object_1.setTransform(180,515);

	this.object_3 = new lib.object_3_1_mc();
	this.object_3.setTransform(396,250);

	this.object_4 = new lib.object_4_1_mc();
	this.object_4.setTransform(646,496);

	this.object_6 = new lib.object_6_1_mc();
	this.object_6.setTransform(365,530);

	this.object_7 = new lib.object_7_1_mc();
	this.object_7.setTransform(322,312);

	this.object_8 = new lib.object_8_1_mc();
	this.object_8.setTransform(394,158);

	this.object_9 = new lib.object_9_1_mc();
	this.object_9.setTransform(463,314);

	this.object_10 = new lib.object_10_1_mc();
	this.object_10.setTransform(478,487);

	this.object_12 = new lib.object_12_1_mc();
	this.object_12.setTransform(543,470);

	this.object_14 = new lib.object_14_1_mc();
	this.object_14.setTransform(194,521);

	this.object_15 = new lib.object_15_1_mc();
	this.object_15.setTransform(395,235);

	this.object_16 = new lib.object_16_1_mc();
	this.object_16.setTransform(324,522);

	this.object_17 = new lib.object_17_1_mc();
	this.object_17.setTransform(396,245);

	this.object_18 = new lib.object_18_1_mc();
	this.object_18.setTransform(610,452);

	this.object_19 = new lib.object_19_1_mc();
	this.object_19.setTransform(394,251);

	this.object_20 = new lib.object_20_1_mc();
	this.object_20.setTransform(395,250);

	this.object_21 = new lib.object_21_1_mc();
	this.object_21.setTransform(420,503);

	this.object_22 = new lib.object_22_1_mc();
	this.object_22.setTransform(394,353);

	this.object_23 = new lib.object_23_1_mc();
	this.object_23.setTransform(520,482);

	this.object_24 = new lib.object_24_1_mc();
	this.object_24.setTransform(396,353);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_3}]},1).to({state:[{t:this.object_4}]},1).to({state:[]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[]},1).to({state:[{t:this.object_12}]},1).to({state:[]},1).to({state:[{t:this.object_14}]},1).to({state:[{t:this.object_15}]},1).to({state:[{t:this.object_16}]},1).to({state:[{t:this.object_17}]},1).to({state:[{t:this.object_18}]},1).to({state:[{t:this.object_19}]},1).to({state:[{t:this.object_20}]},1).to({state:[{t:this.object_21}]},1).to({state:[{t:this.object_22}]},1).to({state:[{t:this.object_23}]},1).to({state:[{t:this.object_24}]},1).wait(1));

	// objects
	this.subject_1 = new lib.subject_1_1_mc();
	this.subject_1.setTransform(403.8,372.2);

	this.subject_2 = new lib.subject_2_1_mc();
	this.subject_2.setTransform(403.8,372.2);

	this.subject_3 = new lib.uhod_za_licom_5();
	this.subject_3.setTransform(441.3,414.5);

	this.subject_4 = new lib.subject_4_1_mc();
	this.subject_4.setTransform(403.8,372.2);

	this.subject_5 = new lib.subject_5_1_mc();
	this.subject_5.setTransform(403.8,372.2);

	this.subject_6 = new lib.subject_6_1_mc();
	this.subject_6.setTransform(403.8,372.2);

	this.subject_7 = new lib.subject_7_1_mc();
	this.subject_7.setTransform(403.8,372.2);

	this.subject_8 = new lib.subject_8_1_mc();
	this.subject_8.setTransform(403.8,372.2);

	this.subject_9 = new lib.subject_9_1_mc();
	this.subject_9.setTransform(403.8,372.2);

	this.subject_10 = new lib.subject_10_1_mc();
	this.subject_10.setTransform(403.8,372.2);

	this.subject_11 = new lib.subject_11_1_mc();
	this.subject_11.setTransform(403.8,372.2);

	this.subject_12 = new lib.subject_12_1_mc();
	this.subject_12.setTransform(403.8,372.2);

	this.subject_13 = new lib.subject_13_1_mc();
	this.subject_13.setTransform(403.8,372.2);

	this.subject_14 = new lib.subject_14_1_mc();
	this.subject_14.setTransform(403.8,372.2);

	this.subject_15 = new lib.subject_15_1_mc();
	this.subject_15.setTransform(403.8,372.2);

	this.subject_16 = new lib.subject_16_1_mc();
	this.subject_16.setTransform(403.8,372.2);

	this.subject_17 = new lib.uhod_za_licom_32();
	this.subject_17.setTransform(441.3,414.5);

	this.subject_18 = new lib.subject_18_1_mc();
	this.subject_18.setTransform(403.8,372.2);

	this.subject_19 = new lib.subject_19_1_mc();
	this.subject_19.setTransform(403.8,372.2);

	this.subject_20 = new lib.uhod_za_licom_37();
	this.subject_20.setTransform(441.3,414.5);

	this.subject_21 = new lib.subject_21_1_mc();
	this.subject_21.setTransform(403.8,372.2);

	this.subject_22 = new lib.subject_22_1_mc();
	this.subject_22.setTransform(403.8,372.2);

	this.subject_23 = new lib.subject_23_1_mc();
	this.subject_23.setTransform(403.8,372.2);

	this.subject_24 = new lib.subject_24_1_mc();
	this.subject_24.setTransform(403.8,372.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.subject_20}]},1).to({state:[{t:this.subject_21}]},1).to({state:[{t:this.subject_22}]},1).to({state:[{t:this.subject_23}]},1).to({state:[{t:this.subject_24}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(3.8,-329.4,800,1069.1);
p.frameBounds = [rect, rect, new cjs.Rectangle(3.8,-139,800,878.7), rect=new cjs.Rectangle(3.8,-329.4,800,1069.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(3.8,-139,800,878.7), rect=new cjs.Rectangle(3.8,-329.4,800,1069.1), rect, new cjs.Rectangle(3.8,-139,800,878.7), rect=new cjs.Rectangle(3.8,-329.4,800,1069.1), rect, rect, rect];


(lib.LocationScreen_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(405.1,440.2,0.688,0.688,0,0,0,0.1,0.2);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800,0.889,0.889);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(200,-50,0.8,0.8);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_4_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_3_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-597.4,1200,1469.5);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(710,500,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800,0.889,0.889);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_4_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1201.4);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(720,330,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800,0.889,0.889);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_4_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1201.4);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(710,500,0.813,0.813);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800,0.889,0.889);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_4_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1201.4);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "64px 'Arial'", "#FF0000");
	this.text.lineHeight = 74;
	this.text.lineWidth = 252;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();

	this.instance_1 = new lib.CopyrightScreen();

	this.instance_2 = new lib.WelcomeScreen();

	this.instance_3 = new lib.SelectionScreen();

	this.instance_4 = new lib.LocationScreen_1();

	this.instance_5 = new lib.LocationScreen_2();

	this.instance_6 = new lib.LocationScreen_3();

	this.instance_7 = new lib.LocationScreen_4();

	this.instance_8 = new lib.RedirectScreen();

	this.instance_9 = new lib.ResultScreen();
	this.instance_9.setTransform(0,402.9,1,1,0,0,0,0,402.9);

	this.instance_10 = new lib.InstructionScreen();

	this.gravity_explosion_comp = new lib.GravityExplosionMC();
	this.gravity_explosion_comp.setTransform(345,50);

	this.instance_11 = new lib.TrackMove();
	this.instance_11.setTransform(270,50);

	this.instance_12 = new lib.Cursor();
	this.instance_12.setTransform(185,50);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(115.1,50,0.583,0.583,0,0,0,0.1,0);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(45.1,50,0.583,0.583,0,0,0,0.1,0);

	this.instance_13 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_12},{t:this.instance_11},{t:this.gravity_explosion_comp}]},1).to({state:[{t:this.instance_13}]},1).to({state:[]},1).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,256.5,75.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, new cjs.Rectangle(-262.6,-190.8,1262.7,1191.9), new cjs.Rectangle(-262.6,-280.8,1265.3,1161.9), rect=new cjs.Rectangle(-262.6,-329.4,1262.7,1201.4), rect, rect, new cjs.Rectangle(-200,-597.4,1200,1469.5), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-262.6,-319.9,1262.7,1732.8), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(10,0,353,100), new cjs.Rectangle(-1200,0,3200,600), rect=null, rect, rect, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,256.5,75.5);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;