


var single = "toggle",
    long = "off",
    double = "brightness_high"; // "dim", "brightness_low", "toggle", "off", "brightness_high"

var ps = new PersistentStorage("track_light_color_temperature", {
    global: true
});

var Illum_night_mode = 10

var ps_1 = new PersistentStorage("brightness_and_color_temp_track_light", {
  global: true
});



function getButtonClickType (cellName) {
  if (cellName.indexOf("Single") != -1) {
 return "Single"
  }
  else if (cellName.indexOf("Double") != -1) {
   return "Double"
  }
  else if (cellName.indexOf("Long") != -1) {
  return "Long"
  }
}

function get_brightness (obj) {
  if (!ps_1[obj.actionControl + '_Brightness']) {
    ps_1[obj.actionControl + '_Brightness'] = obj.brightness_current
  }else {
    obj.brightness_current = ps_1[obj.actionControl + '_Brightness']
  }
}




 var track_lights_group = [

   {//0
        name: "прихожая",
        actionControl: 'ecodim_dali_gw2_63/Group 0',
        brightnessControl:'ecodim_dali_gw2_63/Group 0 Brightness',
        command: 'lighting tracks/gw2_63_group_0_command',
        state: 'lighting tracks/gw2_63_group_0_state',
        btn: [
            "wb-mdm3_74/Input 5 Single Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_74/Input 5 Double Press Counter",
            "wb-mdm3_184/Input 3 Single Press Counter",
            "wb-mdm3_184/Input 3 Long Press Counter",
            "wb-mdm3_184/Input 3 Double Press Counter",
            "wb-mr6cv3_187/Input 4 Single Press Counter",
            "wb-mr6cv3_187/Input 4 Long Press Counter",
            "wb-mr6cv3_187/Input 4 Double Press Counter",
            //"wb-mr6cv3_187/Input 0 Single Press Counter", //выкл в котельной
            //"wb-mr6cv3_187/Input 0 Long Press Counter",
            //"wb-mr6cv3_187/Input 0 Double Press Counter",
        ],
        brightness: 'lighting tracks/gw2_63_group_0_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        sensor: {
          motion: 'wb-msw-v4_220/Current Motion',
          max_motion: 'wb-msw-v4_220/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_220/Illuminance',
          setpoint_Illuminance: Illum_night_mode,
          activaited: "sensor_1/Activaited",
          status: "sensor_1/status",
          rule: null,
                 },
        timer: {
          on: true,
          id: null,
          time: 300,
          time_night_mode: 60,
        },
        timer_1: { // задержка установки флага в 'night' после выключения света
          id: null,
          time: 5,
        },
        func:  [lightController_1,
                //set_color_temp,
                ]
    },
    {//1
        name: "гардероб 1",
        actionControl: 'ecodim_dali_gw2_63/Group 1',
        brightnessControl:'ecodim_dali_gw2_63/Group 1 Brightness',
        command: 'lighting tracks/gw2_63_group_1_command',
        state: 'lighting tracks/gw2_63_group_1_state',
        btn: ["wb-mcm8_165/Input 7 Single Press Counter",
            "wb-mcm8_165/Input 7 Long Press Counter",
            "wb-mcm8_165/Input 7 Double Press Counter",
            //"wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_63_group_1_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 200,
        color_temperature: 4500,
        flag: '...',
        sensor: {
          motion: 'wb-msw-v4_179/Current Motion',
          max_motion: 'wb-msw-v4_179/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_179/Illuminance',
          setpoint_Illuminance: Illum_night_mode,
          activaited: "sensor_2/Activaited",
          status: "sensor_2/status",
          rule: null,
                 },
        timer: {
          on: true,
          id: null,
          time: 300,
          time_night_mode: 60,
        },
        timer_1: { //
          id: null,
          time: 5,
        },
        func:  [lightController_1,
                //set_color_temp,
                ]
    },
    {//2
        name: 'кухня',
        actionControl: 'ecodim_dali_gw2_63/Group 2',
        brightnessControl:'ecodim_dali_gw2_63/Group 2 Brightness',
        command: 'lighting tracks/gw2_63_group_2_command',
        state: 'lighting tracks/gw2_63_group_2_state',
        btn: [    
                  "wb-led_185/Input 3 Single Press Counter",
                  "wb-led_185/Input 3 Double Press Counter",
                  "wb-led_185/Input 3 Long Press Counter",
                  "wb-mdm3_184/Input 2 Single Press Counter",
                  "wb-mdm3_184/Input 2 Double Press Counter",
                  "wb-mdm3_184/Input 2 Long Press Counter",
                  "wb-mcm8_165/Input 3 Single Press Counter",
                  "wb-mcm8_165/Input 3 Double Press Counter",
                  "wb-mcm8_165/Input 3 Long Press Counter",
              ],
        brightness: 'lighting tracks/gw2_63_group_2_brightness',
        brightness_current: 201,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//3
        name: "зал у лестницы",
        actionControl: "ecodim_dali_gw2_63/Group 3",
        brightnessControl:'ecodim_dali_gw2_63/Group 3 Brightness',
        command: 'lighting tracks/gw2_63_group_3_command',
        state: 'lighting tracks/gw2_63_group_3_state',
        btn: [
            "wb-mcm8_165/Input 6 Single Press Counter",
            "wb-mcm8_165/Input 6 Long Press Counter",
            "wb-mcm8_165/Input 6 Double Press Counter",
           // "wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_63_group_3_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//4
        name: "зал у тв",
        actionControl: "ecodim_dali_gw2_63/Group 4",
        brightnessControl:'ecodim_dali_gw2_63/Group 4 Brightness',
        command: 'lighting tracks/gw2_63_group_4_command',
        state: 'lighting tracks/gw2_63_group_4_state',
        btn: [
            "wb-mcm8_165/Input 2 Single Press Counter",
            "wb-mcm8_165/Input 2 Long Press Counter",
            "wb-mcm8_165/Input 2 Double Press Counter",
            //"wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_63_group_4_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//5
        name: "коридор",
        actionControl: "ecodim_dali_gw2_63/Group 5",
        brightnessControl:'ecodim_dali_gw2_63/Group 5 Brightness',
        command: 'lighting tracks/gw2_63_group_5_command',
        state: 'lighting tracks/gw2_63_group_5_state',
        btn: [
            "wb-mcm8_165/Input 5 Single Press Counter", "wb-mcm8_165/Input 5 Long Press Counter", "wb-mcm8_165/Input 5 Double Press Counter",
            "wb-mdm3_209/Input 3 Single Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter",
            "wb-mdm3_209/Input 3 Double Press Counter",
            //"wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_63_group_5_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        sensor: {
          motion: 'wb-msw-v4_44/Current Motion',
          max_motion: 'wb-msw-v4_44/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_44/Illuminance',
          setpoint_Illuminance: Illum_night_mode,
          activaited: "sensor_6/Activaited",
          status: "sensor_6/status",
          rule: null,
                 },
        timer: {
          on: true,
          id: null,
          time: 600,
          time_night_mode: 60,
        },
        timer_1: { //
          id: null,
          time: 5,
        },
        func:  [lightController_1,
                //set_color_temp,
                ]
    },
    {//6
        name: "кабинет",
        actionControl: "ecodim_dali_gw2_63/Group 6",
        brightnessControl:'ecodim_dali_gw2_63/Group 6 Brightness',
        command: 'lighting tracks/gw2_63_group_6_command',
        state: 'lighting tracks/gw2_63_group_6_state',
        btn: [
            "wb-mcm8_165/Input 1 Single Press Counter",
            "wb-mcm8_165/Input 1 Long Press Counter",
            "wb-mcm8_165/Input 1 Double Press Counter",
            "wb-mdm3_74/Input 4 Single Press Counter",
            "wb-mdm3_74/Input 4 Long Press Counter",
            "wb-mdm3_74/Input 4 Double Press Counter",
           // "wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_63_group_6_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//7
        name: "гардероб 2",
        actionControl: "ecodim_dali_gw2_63/Group 7",
        command: 'lighting tracks/gw2_63_group_7_command',
        brightnessControl:'ecodim_dali_gw2_63/Group 7 Brightness',
        state: 'lighting tracks/gw2_63_group_7_state',
        btn: [
            "wb-mr6cv3_187/Input 3 Single Press Counter",
            "wb-mr6cv3_187/Input 3 Long Press Counter",
            "wb-mr6cv3_187/Input 3 Double Press Counter",
           // "wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_63_group_7_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        sensor: {
          motion: 'wb-msw-v4_139/Current Motion',
          max_motion: 'wb-msw-v4_139/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_139/Illuminance',
          setpoint_Illuminance: Illum_night_mode,
          activaited: "sensor_5/Activaited",
          status: "sensor_5/status",
          rule: null,
                 },
        timer: {
          on: true,
          id: null,
          time: 300,
          time_night_mode: 60,
        },
        timer_1: { //
          id: null,
          time: 5,
        },
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//8
        name: "душевая 1 эт.",
        actionControl: "ecodim_dali_gw2_63/Group 8",
        brightnessControl:'ecodim_dali_gw2_63/Group 8 Brightness',
        command: 'lighting tracks/gw2_63_group_8_command',
        state: 'lighting tracks/gw2_63_group_8_state',
        btn: [
           "wb-led_163/Input 2 Single Press Counter",
           "wb-led_163/Input 2 Double Press Counter",
           "wb-led_163/Input 2 Long Press Counter",
           "wb-led_163/Input 1 Single Press Counter",
           "wb-led_163/Input 1 Double Press Counter",
           "wb-led_163/Input 1 Long Press Counter",
          // "wb-mdm3_74/Input 5 Long Press Counter",

        ],
        brightness: 'lighting tracks/gw2_63_group_8_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: 'current',
        sensor: {
          motion: 'wb-msw-v4_46/Current Motion',
          max_motion: 'wb-msw-v4_46/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_46/Illuminance',
          setpoint_Illuminance: Illum_night_mode,
          activaited: "sensor_7/Activaited",
          status: "sensor_7/status",
          rule: null,
                 },
        timer: {
          on: true,
          id: null,
          time: 300,
          time_night_mode: 60,
        },
        timer_1: { //
          id: null,
          time: 5,
        },
        func:  [lightController_1,
                //set_color_temp,
                ]
    },
    {//9
        name: "галерея у детских",
        actionControl: "ecodim_dali_gw2_62/Group 0",
        brightnessControl:'ecodim_dali_gw2_62/Group 0 Brightness',
        command: 'lighting tracks/gw2_62_group_0_command',
        state: 'lighting tracks/gw2_62_group_0_state',
        btn: [
            "wb-mcm8_165/Input 4 Single Press Counter",
            //"wb-mr6cv3_31/Input 3 Single Press Counter",
           // "wb-mr6cv3_31/Input 3 Long Press Counter",
           // "wb-mr6cv3_31/Input 3 Double Press Counter",
            "wb-mr6cv3_31/Input 4 Single Press Counter",
            "wb-mr6cv3_31/Input 4 Long Press Counter",
            "wb-mr6cv3_31/Input 4 Double Press Counter",
            //"wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_62_group_0_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//10
    //     name: "галерея у лестницы",
    //     actionControl: "ecodim_dali_gw2_62/Group 1",
    //     brightnessControl:'ecodim_dali_gw2_62/Group 1 Brightness',
    //     command: 'lighting tracks/gw2_62_group_1_command',
    //     state: 'lighting tracks/gw2_62_group_1_state',
    //     btn: [
    //        // "wb-mcm8_165/Input 4 Single Press Counter",
    //         "wb-mr6cv3_31/Input 4 Single Press Counter",
    //         "wb-mr6cv3_31/Input 4 Long Press Counter",
    //         "wb-mr6cv3_31/Input 4 Double Press Counter",
    //         //"wb-mdm3_74/Input 5 Long Press Counter",
    //     ],
    //     btn_1: ['wb-mcm8_165/Input 4 Single Press Counter'], // для функции слежения monitoring_1
    //     brightness: 'lighting tracks/gw2_62_group_1_brightness',
    //     brightness_current: 200,
    //     brightness_high: 254,
    //     brightness_night_mode: 50,
    //     color_temperature: 4500,
    //     flag: '...',
    //    // master: track_lights_group[9].brightnessControl, // для функции слежения monitoring_1
    //    get master() {return track_lights_group[9]},
    //     func:  [lightController_2,
    //             set_color_temp,
    //             monitoring_1,
    //         ]
    },
    {//11
        name: "детская 2",
        actionControl: "ecodim_dali_gw2_62/Group 2",
        brightnessControl:'ecodim_dali_gw2_62/Group 2 Brightness',
        command: 'lighting tracks/gw2_62_group_2_command',
        state: 'lighting tracks/gw2_62_group_2_state',
        btn: [
            "wb-mr6cv3_31/Input 1 Single Press Counter",
            "wb-mr6cv3_31/Input 1 Long Press Counter",
            "wb-mr6cv3_31/Input 1 Double Press Counter",
            //"wb-mdm3_74/Input 5 Long Press Counter",
        ],
         brightness: 'lighting tracks/gw2_62_group_2_brightness',
         brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//12
        name: "детская 1 угловая",
        actionControl: "ecodim_dali_gw2_62/Group 3",
        brightnessControl:'ecodim_dali_gw2_62/Group 3 Brightness',
        command: 'lighting tracks/gw2_62_group_3_command',
        state: 'lighting tracks/gw2_62_group_3_state',
        btn: [
            "wb-mr6cv3_31/Input 0 Single Press Counter",
            "wb-mr6cv3_31/Input 0 Long Press Counter",
            "wb-mr6cv3_31/Input 0 Double Press Counter",
            "wb-mdm3_118/Input 1 Long Press Counter",
           // "wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_62_group_3_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//13
        name: "спальня",
        actionControl: "ecodim_dali_gw2_62/Group 4",
        brightnessControl:'ecodim_dali_gw2_62/Group 4 Brightness',
        command: 'lighting tracks/gw2_62_group_4_command',
        state: 'lighting tracks/gw2_62_group_4_state',
        btn: [
            "wb-mr6cv3_246/Input 0 Single Press Counter",
            "wb-mr6cv3_246/Input 0 Long Press Counter",
            "wb-mr6cv3_246/Input 0 Double Press Counter",
            "wb-mr6cv3_246/Input 6 Single Press Counter",
            "wb-mr6cv3_246/Input 6 Long Press Counter",
            "wb-mr6cv3_246/Input 6 Double Press Counter",
           // "wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_62_group_4_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//14
        name: "спальня коридор",
        actionControl: "ecodim_dali_gw2_62/Group 5",
        brightnessControl:'ecodim_dali_gw2_62/Group 5 Brightness',
        command: 'lighting tracks/gw2_62_group_5_command',
        state: 'lighting tracks/gw2_62_group_5_state',
        btn: [
            "wb-mr6cv3_246/Input 2 Single Press Counter",
            "wb-mr6cv3_246/Input 2 Long Press Counter",
            "wb-mr6cv3_246/Input 2 Double Press Counter",
            "wb-mr6cv3_246/Input 1 Single Press Counter",
            "wb-mr6cv3_246/Input 1 Long Press Counter",
            "wb-mr6cv3_246/Input 1 Double Press Counter",
           //"wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_62_group_5_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//15
        name: "гардероб 3",
        actionControl: "ecodim_dali_gw2_62/Group 6",
        brightnessControl:'ecodim_dali_gw2_62/Group 6 Brightness',
        command: 'lighting tracks/gw2_62_group_6_command',
        state: 'lighting tracks/gw2_62_group_6_state',
        btn: [
            "wb-mr6cv3_31/Input 6 Single Press Counter",
            "wb-mr6cv3_31/Input 6 Long Press Counter",
            "wb-mr6cv3_31/Input 6 Double Press Counter",
           // "wb-mdm3_74/Input 5 Long Press Counter",
        ],
        brightness: 'lighting tracks/gw2_62_group_6_brightness',
        brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        sensor: {
          motion: 'wb-msw-v4_96/Current Motion',
          max_motion: 'wb-msw-v4_96/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_96/Illuminance',
          setpoint_Illuminance: Illum_night_mode,
          activaited: "sensor_12/Activaited",
          status: "sensor_12/status",
          rule: null,
                 },
        timer: {
          on: true,
          id: null,
          time: 300,
          time_night_mode: 60,
        },
        timer_1: { //
          id: null,
          time: 5,
        },
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//16
        name: "душевая 2 эт.",
        actionControl: "ecodim_dali_gw2_62/Group 7",
        command: 'lighting tracks/gw2_62_group_7_command',
        brightnessControl:'ecodim_dali_gw2_62/Group 7 Brightness',
        state: 'lighting tracks/gw2_62_group_7_state',
        btn: [
            //"wb-led_52/Input 1 Single Press Counter",
            "wb-mr6cv3_31/Input 5 Single Press Counter",
            "wb-mr6cv3_31/Input 5 Long Press Counter",
            "wb-mr6cv3_31/Input 5 Double Press Counter",
            //"wb-mdm3_74/Input 5 Long Press Counter",
        ],
         brightness: 'lighting tracks/gw2_62_group_7_brightness',
         brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        sensor: {
          motion: 'wb-msw-v4_100/Current Motion',
          max_motion: 'wb-msw-v4_100/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_100/Illuminance',
          setpoint_Illuminance: Illum_night_mode,
          activaited: "sensor_11/Activaited",
          status: "sensor_11/status",
          rule: null,
                 },
        timer: {
          on: true,
          id: null,
          time: 300,
          time_night_mode: 60,
        },
        timer_1: { //
          id: null,
          time: 5,
        },
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
    {//17
        name: "ванная 2 эт.",
        actionControl: "ecodim_dali_gw2_62/Group 8",
        brightnessControl:'ecodim_dali_gw2_62/Group 8 Brightness',
        command: 'lighting tracks/gw2_62_group_8_command',
        state: 'lighting tracks/gw2_62_group_8_state',
        btn: [
            //"wb-led_113/Input 1 Single Press Counter",
           // "wb-led_113/Input 1 Double Press Counter",
            "wb-mr6cv3_31/Input 2 Single Press Counter",
            "wb-mr6cv3_31/Input 2 Long Press Counter",
            "wb-mr6cv3_31/Input 2 Double Press Counter",
        ],
         brightness: 'lighting tracks/gw2_62_group_8_brightness',
         brightness_current: 200,
        brightness_high: 254,
        brightness_night_mode: 50,
        color_temperature: 4500,
        flag: '...',
        sensor: {
          motion: 'wb-msw-v4_31/Current Motion',
          max_motion: 'wb-msw-v4_31/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_31/Illuminance',
          setpoint_Illuminance: Illum_night_mode,
          activaited: "sensor_9/Activaited",
          status: "sensor_9/status",
          rule: null,
                 },
        timer: {
          on: true,
          id: null,
          time: 300,
          time_night_mode: 60,
        },
        timer_1: { //
          id: null,
          time: 5,
        },
        func:  [lightController_2,
                //set_color_temp,
                ]
    },
];


var dim_lamp = [{
        name: "споты кухня",
        actionControl: "wb-mdm3_184/K2",
        command: "wb-mdm3_184/K2",
        btn: [
            "wb-mdm3_209/Input 4 Single Press Counter",
            "wb-mdm3_209/Input 4 Long Press Counter",
            "wb-mdm3_209/Input 4 Double Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        brightness: 'wb-mdm3_184/Channel 2',
        brightness_current: 100,
        brightness_high: 100,
        brightness_high_flag: false,
        flag: 'current',
        func: lightController_5
    },
    {
        name: "споты кухня 2",
        actionControl: "wb-mdm3_184/K1",
        command: "wb-mdm3_184/K1",
        btn: [
            "wb-mdm3_184/Input 1 Single Press Counter",
            "wb-mdm3_184/Input 1 Long Press Counter",
            "wb-mdm3_184/Input 1 Double Press Counter",
            "wb-mdm3_184/Input 4 Single Press Counter",
            "wb-mdm3_184/Input 4 Long Press Counter",
            "wb-mdm3_184/Input 4 Double Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        brightness: 'wb-mdm3_184/Channel 1',
        brightness_current: 100,
        brightness_high: 100,
        brightness_high_flag: false,
        flag: 'current',
        brightness_night_mode: 30,
        func: lightController_5,
    },
    {
        name: "гостевая споты",
        actionControl: "wb-mdm3_138/K2",
        command: "wb-mdm3_138/K2",
        btn: [
            "wb-mdm3_138/Input 3 Single Press Counter",
            "wb-mdm3_138/Input 3 Long Press Counter",
            "wb-mdm3_138/Input 3 Double Press Counter",
            "wb-mdm3_138/Input 5 Long Press Counter",
            "wb-mdm3_138/Input 1 Long Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        brightness: 'wb-mdm3_138/Channel 2',
        brightness_current: 100,
        brightness_high: 100,
        brightness_high_flag: false,
        flag: 'current',
        brightness_night_mode: 30,
        func: lightController_5,
    },
    {
        name: "гостевая бра 1",
        actionControl: "wb-mdm3_138/K1",
        command: "wb-mdm3_138/K1",
        btn: [
            "wb-mdm3_138/Input 1 Single Press Counter",
            "wb-mdm3_138/Input 1 Long Press Counter",
            "wb-mdm3_138/Input 1 Double Press Counter",
            "wb-mdm3_138/Input 5 Long Press Counter",
            "wb-mdm3_138/Input 3 Long Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        brightness: 'wb-mdm3_138/Channel 1',
        brightness_current: 100,
        brightness_high: 100,
        brightness_high_flag: false,
        flag: 'current',
        brightness_night_mode: 30,
        func: lightController_5,
    },
    {
        name: "гостевая бра 2",
        actionControl: "wb-mdm3_138/K3",
        command: "wb-mdm3_138/K3",
        btn: [
            "wb-mdm3_138/Input 5 Single Press Counter",
            "wb-mdm3_138/Input 5 Long Press Counter",
            "wb-mdm3_138/Input 5 Double Press Counter",
            "wb-mdm3_138/Input 1 Long Press Counter",
            "wb-mdm3_138/Input 3 Long Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        brightness: 'wb-mdm3_138/Channel 3',
        brightness_current: 100,
        brightness_high: 100,
        brightness_high_flag: false,
        flag: 'current',
        brightness_night_mode: 30,
        func: lightController_5,
    },
    {
        name: "спальня над столом",
        actionControl: "wb-mdm3_118/K1",
        command: "wb-mdm3_118/K1",
        btn: [
            "wb-mdm3_118/Input 1 Single Press Counter",
            "wb-mdm3_118/Input 1 Long Press Counter",
            "wb-mdm3_118/Input 1 Double Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        brightness: 'wb-mdm3_118/Channel 1',
        brightness_current: 100,
        brightness_high: 100,
        brightness_high_flag: false,
        flag: 'current',
        brightness_night_mode: 30,
        func: lightController_5,
    },
    {
        name: "галерея споты",
        actionControl: "wb-mdm3_118/K2",
        command: "wb-mdm3_118/K2",
        btn: [
            "wb-mdm3_118/Input 2 Single Press Counter",
            "wb-mdm3_118/Input 2 Long Press Counter",
            "wb-mdm3_118/Input 2 Double Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        brightness: 'wb-mdm3_118/Channel 2',
        brightness_current: 100,
        brightness_high: 100,
        brightness_high_flag: false,
        flag: 'current',
        brightness_night_mode: 30,
        func: lightController_5,
    },
    {
        name: "кабинет над столом",
        actionControl: "wb-mdm3_74/K2",
        command: "wb-mdm3_74/K2",
        btn: [
            "wb-mdm3_74/Input 2 Single Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        brightness: 'wb-mdm3_74/Channel 2',
        brightness_current: 100,
        brightness_high: 100,
        brightness_high_flag: false,
        flag: 'current',
        brightness_night_mode: 30,
        func: lightController_5,
    },
]

var led_strip = [
    {
            name: "гостевая светодиодная лента",
            actionControl: "wb-led_53/Channel 1",
            command: 'wb-led_53/Channel 1',
            btn: [
                "wb-led_53/Input 1 Single Press Counter",
                "wb-led_53/Input 1 Long Press Counter",
                "wb-led_53/Input 1 Double Press Counter",
                "wb-led_53/Input 2 Single Press Counter",
                "wb-led_53/Input 2 Long Press Counter",
                "wb-led_53/Input 2 Double Press Counter",
                "wb-led_53/Input 3 Single Press Counter",
                "wb-led_53/Input 3 Long Press Counter",
                "wb-led_53/Input 3 Double Press Counter",
                "wb-mdm3_138/Input 3 Long Press Counter",
                "wb-mdm3_138/Input 5 Long Press Counter",
                "wb-mdm3_138/Input 1 Long Press Counter",
                "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter",
                // 'wb-mr6cv3_187/Input 0 Single Press Counter',
                // 'wb-mr6cv3_187/Input 0 Double Press Counter',
                // 'wb-mr6cv3_187/Input 0 Long Press Counter',
            ],
            brightness: 'wb-led_53/Channel 1 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_night_mode: 30,
            brightness_high_flag: false,
            flag: 'current',
            func: lightController_5,
            //func: control_led_strip
        },
        {
            name: "спальня светодиодная лента",
            actionControl: "wb-led_73/Channel 1",
            btn: [
                "wb-mr6cv3_246/Input 3 Single Press Counter",
                "wb-mr6cv3_246/Input 3 Long Press Counter",
                "wb-mr6cv3_246/Input 3 Double Press Counter",
                "wb-mr6cv3_246/Input 0 Long Press Counter",
                "wb-mr6cv3_246/Input 6 Long Press Counter",
                "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter"
            ],
            brightness: 'wb-led_73/Channel 1 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_night_mode: 30,
            func: lightController_5
        },
        {
            name: "зал светодиодная лента",
            actionControl: "wb-led_53/Channel 4",
            btn: [
              'wb-mdm3_74/Input 1 Single Press Counter',
              'wb-mdm3_74/Input 1 Double Press Counter',
              // "wb-mdm3_74/Input 5 Single Press Counter",
              //   "wb-led_53/Input 4 Single Press Counter",
              //   "wb-led_53/Input 4 Long Press Counter",
              //   "wb-led_53/Input 4 Double Press Counter",
                "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter"
            ],
            brightness: 'wb-led_53/Channel 4 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_night_mode: 30,
            func: lightController_5
        },
        {
            name: "душевая 1 эт. полка",
            actionControl: "wb-led_163/Channel 2",
            btn: [
            "wb-led_163/Input 2 Single Press Counter",
              "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter"
            ],
            brightness: 'wb-led_163/Channel 2 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_night_mode: 30,
            brightness_high_flag: false,
            master: track_lights_group[8],
            func: monitoring
        },
        {
            name: "душевая 1 эт. зеркало",
            actionControl: "wb-led_163/Channel 1",
            command: 'lighting tracks/gw2_63_group_8_command',
            // btn: [
            // "wb-led_163/Input 1 Single Press Counter",
            // "wb-led_163/Input 2 Single Press Counter",
            //   "wb-mdm3_74/Input 5 Long Press Counter",
               
            // ],
            brightness: 'wb-led_163/Channel 1 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_night_mode: 30,
            brightness_high_flag: false,
            master: track_lights_group[8],
            func: monitoring,
        },
        {
          name: "душевая 1 эт. под столешней",
          actionControl: "wb-led_163/Channel 3",
          command: "wb-led_163/Channel 3",
          // btn: [
          // // "wb-led_163/Input 1 Single Press Counter",
          //   "wb-mdm3_74/Input 5 Long Press Counter",
          //     "wb-mdm3_209/Input 3 Long Press Counter"
          // ],
          brightness: 'wb-led_163/Channel 3 Brightness',
          brightness_current: 100,
          brightness_high: 100,
          brightness_high_flag: false,
          brightness_night_mode: 30,
          master: track_lights_group[8],
          func: monitoring
      },
        {
            name: "кухня  полки",
            actionControl: "wb-led_185/Channel 1",
            btn: [
            "wb-led_185/Input 2 Single Press Counter",
            "wb-led_185/Input 2 Double Press Counter",
              "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter"
            ],
            brightness: 'wb-led_185/Channel 1 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_night_mode: 30,
            func: lightController_5
        },
        {
            name: "душевая 2 эт. полки",
            actionControl: "wb-led_52/Channel 1",
            btn: [
            "wb-led_52/Input 1 Single Press Counter",
              "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter"
            ],
            brightness: 'wb-led_52/Channel 1 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_high_flag: false,
            brightness_night_mode: 30,
            //master: track_lights_group[16],
            flag: '...',
            sensor: {
              motion: 'wb-msw-v4_100/Current Motion',
              max_motion: 'wb-msw-v4_100/Max Motion',
              setpoint_motion: 50,
              Illuminance:  'wb-msw-v4_100/Illuminance',
              setpoint_Illuminance: Illum_night_mode,
              rule: null,
                     },
            timer: {
              on: true,
              id: null,
              time: 300,
              time_night_mode: 60,
            },
            timer_1: { // задержка установки флага в 'night' после выключения света
              id: null,
              time: 5,
            },
            func: lightController_6
        },
        {
            name: "душевая 2 эт. унитаз",
            actionControl: "wb-led_52/Channel 2",
            btn: [
            "wb-led_52/Input 1 Single Press Counter",
             "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter"
            ],
            brightness: 'wb-led_52/Channel 2 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_high_flag: false,
            brightness_night_mode: 30,
            //master: track_lights_group[16],
            flag: '...',
            sensor: {
              motion: 'wb-msw-v4_100/Current Motion',
              max_motion: 'wb-msw-v4_100/Max Motion',
              setpoint_motion: 50,
              Illuminance:  'wb-msw-v4_100/Illuminance',
              setpoint_Illuminance: Illum_night_mode,
              rule: null,
                     },
            timer: {
              on: true,
              id: null,
              time: 300,
              time_night_mode: 60,
            },
            timer_1: { // задержка установки флага в 'night' после выключения света
              id: null,
              time: 5,
            },
            func: lightController_6
        },
        {
            name: "душевая 2 эт. под столешней",
            actionControl: "wb-led_52/Channel 3",
            btn: [
            "wb-led_52/Input 1 Single Press Counter",
             "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter"
            ],
            brightness: 'wb-led_52/Channel 3 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_high_flag: false,
            brightness_night_mode: 30,
           // master: track_lights_group[16],
            
           flag: '...',
           sensor: {
             motion: 'wb-msw-v4_100/Current Motion',
             max_motion: 'wb-msw-v4_100/Max Motion',
             setpoint_motion: 50,
             Illuminance:  'wb-msw-v4_100/Illuminance',
             setpoint_Illuminance: Illum_night_mode,
             rule: null,
                    },
           timer: {
             on: true,
             id: null,
             time: 300,
             time_night_mode: 60,
           },
           timer_1: { // задержка установки флага в 'night' после выключения света
             id: null,
             time: 5,
           },
           func: lightController_6
        },
        {
            name: "ванная 2 эт. верх",
            actionControl: "wb-led_113/Channel 2",
            btn: [
            "wb-led_113/Input 1 Single Press Counter",
              "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter"
            ],
            brightness: 'wb-led_113/Channel 2 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_high_flag: false,
            brightness_night_mode: 30,
            master: track_lights_group[17],
           
            flag: '...',
            sensor: {
              motion: 'wb-msw-v4_31/Current Motion',
              max_motion: 'wb-msw-v4_31/Max Motion',
              setpoint_motion: 50,
              Illuminance:  'wb-msw-v4_31/Illuminance',
              setpoint_Illuminance: Illum_night_mode,
              rule: null,
                     },
            timer: {
              on: true,
              id: null,
              time: 300,
              time_night_mode: 60,
            },
            timer_1: { // задержка установки флага в 'night' после выключения света
              id: null,
              time: 5,
            },
            func: lightController_6
        },
        {
            name: "ванная 2 эт. под столешней",
            actionControl: "wb-led_113/Channel 1",
            btn: [
            "wb-led_113/Input 1 Single Press Counter",
              "wb-mdm3_74/Input 5 Long Press Counter",
                "wb-mdm3_209/Input 3 Long Press Counter"
            ],
            brightness: 'wb-led_113/Channel 1 Brightness',
            brightness_current: 100,
            brightness_high: 100,
            brightness_high_flag: false,
            brightness_night_mode: 30,
           // master: track_lights_group[17],
            
           flag: '...',
           sensor: {
             motion: 'wb-msw-v4_31/Current Motion',
             max_motion: 'wb-msw-v4_31/Max Motion',
             setpoint_motion: 50,
             Illuminance:  'wb-msw-v4_31/Illuminance',
             setpoint_Illuminance: Illum_night_mode,
             rule: null,
                    },
           timer: {
             on: true,
             id: null,
             time: 300,
             time_night_mode: 60,
           },
           timer_1: { // задержка установки флага в 'night' после выключения света
             id: null,
             time: 5,
           },
           func: lightController_6
        },
        {
        name: "прихожая зеркало",
        actionControl: "wb-led_185/Channel 3",
        command: "wb-led_185/Channel 3",
        btn: [
            "wb-mdm3_74/Input 3 Single Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        brightness: "wb-led_185/Channel 3 Brightness",
        brightness_current: 100,
        brightness_high: 100,
        brightness_high_flag: false,
        flag: 'current',
        brightness_night_mode: 30,
        func: lightController_5,
       }
    
]

var lamp = [{
        name: "прачечная дальний светильник",
        actionControl: "wb-mr6cv3_228/K1",
        btn: [
            "wb-mr6cv3_228/Input 6 Single Press Counter",
            "wb-mr6cv3_228/Input 6 Long Press Counter",
           "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        sensor: {
          motion: 'wb-msw-v4_91/Current Motion',
          max_motion: 'wb-msw-v4_91/Max Motion',
          setpoint_motion: 25,
          Illuminance:  'wb-msw-v4_91/Illuminance',
          setpoint_Illuminance: 50,
          activaited: true,
          rule: null,
                 },
        timer: {
          activaited: true,
          id: null,
          time: 300,
        },
        func: lightController_4
    },
{
        name: "прачечная",
        actionControl: "wb-mr6cv3_228/K6",
        btn: [
            "wb-mr6cv3_228/Input 6 Double Press Counter",
            "wb-mr6cv3_228/Input 6 Long Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        sensor: {
          motion: 'wb-msw-v4_91/Current Motion',
          max_motion: 'wb-msw-v4_91/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_91/Illuminance',
          setpoint_Illuminance: 300,
          activaited: false,
          rule: null,
                 },
        timer: {
          activaited: true,
          id: null,
          time: 1200,
        },
        func: lightController_4
    },

    {
        name: "туалет гостевой",
        actionControl: "wb-mr6cv3_187/K2",
        btn: [
            "wb-mr6cv3_187/Input 1 Single Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        sensor: {
          motion: 'wb-msw-v4_134/Current Motion',
          max_motion: 'wb-msw-v4_134/Max Motion',
          setpoint_motion: 50,
          Illuminance:  'wb-msw-v4_134/Illuminance',
          setpoint_Illuminance: 20,
          activaited: true,
          rule: null,
                 },
        timer: {
          activaited: true,
          id: null,
          time: 300,
        },
        func: lightController_3
    },
    {
        name: "детская 1 торшер",
        actionControl: "wb-mr6cv3_228/K2",
        btn: [
            "wb-mr6cv3_228/Input 2 Single Press Counter",
            "wb-mr6cv3_228/Input 2 Long Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        func: lightController_4
    },
    {
        name: "детская 1 торшер",
        actionControl: "wb-mr6cv3_228/K3",
        btn: [
            "wb-mr6cv3_228/Input 3 Single Press Counter",
            "wb-mr6cv3_228/Input 3 Long Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        func: lightController_4
    },
    {
        name: "зал торшер",
        actionControl: "wb-mdm3_74/K1",
        btn: [
            "wb-mdm3_74/Input 1 Single Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        func: lightController_4
    },
    {
        name: "спальня бра 1",
        actionControl: "wb-mr6cv3_246/K4",
        btn: [
            "wb-mr6cv3_246/Input 4 Single Press Counter",
            "wb-mr6cv3_246/Input 4 Long Press Counter",
            "wb-mr6cv3_246/Input 4 Double Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        func: lightController_4
    },
    {
        name: "спальня бра 2",
        actionControl: "wb-mr6cv3_246/K5",
        btn: [
            "wb-mr6cv3_246/Input 5 Single Press Counter",
            "wb-mr6cv3_246/Input 5 Long Press Counter",
            "wb-mr6cv3_246/Input 5 Double Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        func: lightController_4
    },
    {
        name: "зал люстра",
        actionControl: "wb-mr6cv3_228/K4",
        btn: [
            "wb-mcm8_156/Input 1 Single Press Counter",
            "wb-mdm3_209/Input 5 Single Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        func: control_lamp_lystra
    },
    // {
    //     name: "зал люстра",
    //     actionControl: "wb-mr6cv3_228/K5",
    //     btn: [
    //         "wb-mcm8_156/Input 1 Single Press Counter",
    //         "wb-mdm3_209/Input 5 Single Press Counter",
    //         "wb-mdm3_74/Input 5 Long Press Counter",
    //         "wb-mdm3_209/Input 3 Long Press Counter"
    //     ],
    //     func: control_lamp
    // },
    {
        name: "котельная",
        actionControl: "wb-mr6cv3_187/K1",
        btn: [
            "wb-mr6cv3_187/Input 0 Single Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        func: lightController_4
    },
    {
        name: "колясочная",
        actionControl: "wb-mr6cv3_187/K3",
        btn: [
          "wb-mr6cv3_187/Input 2 Single Press Counter",
            "wb-mdm3_74/Input 5 Long Press Counter",
            "wb-mdm3_209/Input 3 Long Press Counter"
        ],
        func: lightController_4
    }

]




dim_lamp.forEach(function(item){
    item.func(item)
    });

led_strip.forEach(function(item){
var obj = item
if (obj.hasOwnProperty('func')){
  item.func(obj)
}

});

lamp.forEach(function(item){
item.func(item)
});


// для трековых светильников----------------------------------------------------------------------------------------------------------

track_lights_group.forEach(function(item){
 // var obj = item
 if (item.hasOwnProperty('func')) {
    item.func.forEach(function(i){
        i(item)
        })
 }
})








defineRule("master_toggle_dali", {
    whenChanged: ["wb-mdm3_74/Input 5 Long Press Counter", "wb-mdm3_209/Input 3 Long Press Counter"],
    then: function() {
        dev["ecodim_dali_gw2_63/Brightness"] = 0;
        dev["ecodim_dali_gw2_62/Brightness"] = 0;
        track_lights_group.forEach(function(obj){
          if (obj.hasOwnProperty('sensor')) {
            if(obj.sensor.timer_id){
                debug ("master_toggle_dali")
                clearTimeout(obj.sensor.timer_id)
            }
            if (obj.sensor.rule) {disableRule(obj.sensor.rule)
            setTimeout(function(){enableRule(obj.sensor.rule)},3000)}
          }
          dev[obj.command] = false
        })
}
})




function control_lamp_lystra() { // только для люстры в гостинной
var obj = this

    defineRule({
        whenChanged: obj.btn,
        then: function(newValue, devName, cellName) {
          var click_action = getButtonClickType(cellName)
           // var topic = devName + "/" + cellName;

           switch(click_action) {
            case "Single": 
            if (dev['wb-mr6cv3_228/K4'] || dev['wb-mr6cv3_228/K5']) {
              dev['wb-mr6cv3_228/K4'] = false
              dev['wb-mr6cv3_228/K5'] = false
            }
            else {
              dev['wb-mr6cv3_228/K4'] = true
              dev['wb-mr6cv3_228/K5'] = true
            }
            break
          
            case "Long":  
               dev['wb-mr6cv3_228/K4'] = false
              dev['wb-mr6cv3_228/K5'] = false
            //dev[obj.actionControl] = false;
            break
    
          }
        }

    });
}



 // Функция установки цветовой темперауры для трековых светильников

// function set_color_temp (obj) {
//     //var obj = this
//     var color_temp = obj.color_temperature
//        if(!ps_1[obj.actionControl + '_color_temp']) {
//       ps_1[obj.actionControl + '_color_temp'] = color_temp;
//     }
//     else {
//       color_temp = ps_1[obj.actionControl + '_color_temp']
//     }
    
//     defineRule({
//     whenChanged: obj.actionControl + ' Color Temperature', 
//     then: function(newValue) {
//         ps_1[obj.actionControl + '_color_temp'] = newValue
//         color_temp = newValue
//     }
//   })
//     var set_ct = defineRule({
//       when: function () {return false},
//       then: function () {
//           if(ps_1[obj.actionControl + '_color_temp']) {
//               dev[obj.actionControl + ' Color Temperature'] = ps_1[obj.actionControl + '_color_temp'];
//             }
//             else {
//               dev[obj.actionControl + ' Color Temperature'] = color_temp
              
//             }
//       }
//     })
//     runRule(set_ct)
//   }


/*
 * Функция set_color_temp(arr)
 * 
 * Регистрирует правило (defineRule), которое запускается по длинному нажатию 
 * на кнопку "wb-mr6cv3_187/Input 0".
 * 
 * При срабатывании последовательно, с задержкой в 500 мс, устанавливает 
 * цветовую температуру (color_temperature) для всех групп освещения, 
 * перечисленных в переданном массиве 'arr'. 
 * 
 * Во время выполнения цикла правило временно отключается (disableRule), 
 * чтобы предотвратить повторный запуск до завершения всех операций.
 */

function set_color_temp (arr) {
var count = 0;
var timer_id = null

var RULE_REF = defineRule({
  whenChanged: "wb-mr6cv3_187/Input 0 Long Press Counter",
  then: function() {
disableRule(RULE_REF);
    dev['buzzer/enabled'] = true
setTimeout(function(){
  dev['buzzer/enabled'] = false
},300)
timer_id = setInterval(function() {
if (count < arr.length) {
    dev[arr[count].actionControl + ' Color Temperature'] = arr[count].color_temperature
    count++
}
else {
  clearInterval(timer_id);
  count = 0;
  timer_id = null
  enableRule(RULE_REF);
}
}, 500);
  }
})
}

set_color_temp(track_lights_group)
  
// функция управление трековыми светильниками с датчиком движения 
// описание функции в конце файла
function  lightController_1 (obj) {
    //obj.flag == 'current' || 'high' || 'night' || '...'

  processHACommand(obj)
  
  obj.sensor.rule = defineRule({
    whenChanged: obj.sensor.motion,
    then: function (newValue) {
      if ((dev[obj.sensor.Illuminance] < obj.sensor.setpoint_Illuminance) && (newValue > obj.sensor.setpoint_motion)){
       switch(obj.flag) {
        case 'night':
          dev[obj.brightnessControl] = obj.brightness_night_mode
        break
        case 'current':
          dev[obj.brightnessControl] = obj.brightness_current
        break
        case 'high':
          dev[obj.brightnessControl] = obj.brightness_high
        break
        case '...':
          dev[obj.brightnessControl] = obj.brightness_night_mode
        break
       }
        disableRule(obj.sensor.rule)
      }
      
  }
  })
  
    defineRule ({
      whenChanged: obj.brightnessControl,
      then: function(newValue) {
        var time = getSetpointTimer (obj.flag, obj.timer.time_night_mode, obj.timer.time)
        if (newValue) {
          dev[obj.state] = true
          resetTimerTimeout (obj.timer_1.id)
          obj.timer.id = setInterval(function () {
          //  debug ("setInterval {}".format(obj.timer.id))
            if (dev[obj.sensor.max_motion] < obj.sensor.setpoint_motion) {
              resetTimerInterval (obj.timer.id)
              dev[obj.brightnessControl] = 0
              enableRule(obj.sensor.rule)
            }
          }, time);
        }
        else {
         // debug (obj.flag)
          resetTimerInterval (obj.timer.id)
          dev[obj.state] = false
  obj.timer_1.id = setTimeout(function(){
            obj.flag = 'night'
            //debug(obj.flag)
          }, obj.timer_1.time * 1000)
        }
  
        if (((obj.flag !='high') && (obj.flag != 'night') && (obj.flag != '...')) && newValue != 0 ) {
          obj.brightness_current= newValue
          ps_1[obj.actionControl + '_Brightness'] = newValue;
        }
        
  
      }
    })
  
    defineRule({
      whenChanged: obj.btn,
      then: function (newValue, devName, cellName) {
        var click_action = getButtonClickType(cellName)
        resetTimerInterval (obj.timer.id)
        switch(click_action) {
          case "Single": 
          if (dev[obj.brightnessControl] == 0) {
            obj.flag = 'current'
            dev[obj.brightnessControl] = obj.brightness_current
          }
          else if (dev[obj.brightnessControl] != 0 && (obj.flag == 'high' || obj.flag == 'current' || obj.flag == '...')){
            dev[obj.brightnessControl] = 0
            delayedEnableRule(obj.sensor.rule, obj.brightnessControl, 2000)
          }
          else if (dev[obj.brightnessControl] != 0 && (obj.flag == 'night')) {
            obj.flag = 'current'
            dev[obj.brightnessControl] = obj.brightness_current
          }
          break
        
          case "Double":  
          if (dev[obj.brightnessControl] == 0) {
            obj.flag = 'high'
            dev[obj.brightnessControl] = obj.brightness_high
          }
          else if (dev[obj.brightnessControl] != 0 && obj.flag == 'high' ) {
            obj.flag = 'current'
            dev[obj.brightnessControl] = obj.brightness_current
          }
          else if (dev[obj.brightnessControl] != 0 && obj.flag == 'current' ) {
            obj.flag = 'high'
            dev[obj.brightnessControl] = obj.brightness_high
          }
          break
  
          case "Long":  
          dev[obj.brightnessControl] = 0
          delayedEnableRule(obj.sensor.rule, obj.brightnessControl, 2000)
          break
  
        }
      }
    })
  }
  
  
  // функция управление трековыми светильниками
  
  function  lightController_2 (obj) {
    //obj.flag == 'current' || 'high' || 'night' || '...'
 
  processHACommand (obj)
  
    defineRule ({
      whenChanged: obj.brightnessControl,
      then: function(newValue) {
        if (newValue) {
          dev[obj.state] = true
        }
        else {
          dev[obj.state] = false
        }
      }
    })
  

  
    defineRule({
      whenChanged: obj.btn,
      then: function (newValue, devName, cellName) {
        var click_action = getButtonClickType(cellName)
        debug('btn')
        switch(click_action) {
          case "Single": 
          if (dev[obj.brightnessControl] == 0) {
            obj.flag = 'current'
            dev[obj.brightnessControl] = obj.brightness_current
          }
          else if (dev[obj.brightnessControl] != 0 && (obj.flag == 'high' || obj.flag == 'current' || obj.flag == '...')){
            dev[obj.brightnessControl] = 0
          }
          else if (dev[obj.brightnessControl] != 0 && (obj.flag == 'night')) {
            obj.flag = 'current'
            dev[obj.brightnessControl] = obj.brightness_current
          }
          break
        
          case "Double":  
          if (dev[obj.brightnessControl] == 0) {
            obj.flag = 'high'
            dev[obj.brightnessControl] = obj.brightness_high
          }
          else if (dev[obj.brightnessControl] != 0 && obj.flag == 'high' ) {
            obj.flag = 'current'
            dev[obj.brightnessControl] = obj.brightness_current
          }
          else if (dev[obj.brightnessControl] != 0 && obj.flag == 'current' ) {
            obj.flag = 'high'
            dev[obj.brightnessControl] = obj.brightness_high
          }
          break
  
          case "Long":  
          dev[obj.brightnessControl] = 0
          break
  
        }
      }
    })
  }



// функция управление светильниками без диммирования с датчиком движения 
// и выключением света через заданное время
function  lightController_3 (obj) {
  if (obj.hasOwnProperty('sensor')) {
    if (obj.sensor.activaited) {
      obj.sensor.rule = defineRule({
        whenChanged: obj.sensor.motion,
        then: function (newValue) {
          if ((dev[obj.sensor.Illuminance] < obj.sensor.setpoint_Illuminance) && (newValue > obj.sensor.setpoint_motion)){
           dev[obj.actionControl] = true
            disableRule(obj.sensor.rule)
          }
          
      }
      })
    }
  }
  
  
    defineRule ({
      whenChanged: obj.actionControl,
      then: function(newValue) {
        if (newValue) {
  
        if (obj.hasOwnProperty('timer')) {
          if (obj.timer.activaited) {
            obj.timer.id = setInterval(function () {
              debug ("setInterval {} {}".format(obj.actionControl, obj.timer.id))
              if (dev[obj.sensor.max_motion] < obj.sensor.setpoint_motion) {
                resetTimerInterval (obj.timer.id)
                dev[obj.actionControl] = false
                enableRule(obj.sensor.rule)
              }
            }, obj.timer.time * 1000);
          }
        }
  
        }
        else {
  
          resetTimerInterval (obj.timer.id)
          enableRule(obj.sensor.rule)
        }
      }
    })
  
    
    defineRule({
      whenChanged: obj.btn,
      then: function (newValue, devName, cellName) {
        var click_action = getButtonClickType(cellName)
        resetTimerInterval (obj.timer.id)
        switch(click_action) {
          case "Single": 
          if (dev[obj.actionControl]) {
            dev[obj.actionControl] = false
            delayedEnableRule(obj.sensor.rule, obj.actionControl, 2000)
          }
          else {
            dev[obj.actionControl] = true
          }
          break
        
          case "Long":  
          dev[obj.actionControl] = false
          delayedEnableRule(obj.sensor.rule, obj.actionControl, 2000)
          break
  
        }
      }
    })
  }
  
  // функция управление светильниками без диммирования
  function  lightController_4 (obj) {
  
    defineRule({
      whenChanged: obj.btn,
      then: function (newValue, devName, cellName) {
        var click_action = getButtonClickType(cellName)
        switch(click_action) {
          case "Single": 
          if (dev[obj.actionControl]) {
            dev[obj.actionControl] = false
          }
          else {
            dev[obj.actionControl] = true
          }
          break
            
          case "Double": 
          if (dev[obj.actionControl]) {
            dev[obj.actionControl] = false
          }
          else {
            dev[obj.actionControl] = true
          }
          break
        
          case "Long":  
          dev[obj.actionControl] = false
          break
  
        }
      }
    })
  }


 // функция управление светильниками и светодиодными лентами с диммированием
function  lightController_5 (obj) {
  //obj.flag == 'current' || 'high' || 'night' || '...'
  defineRule({
    whenChanged: obj.brightness,
    then: function(newValue) {
      if (newValue) {
        if ((obj.flag !='high') && (obj.flag != 'night')&& (obj.flag != '...')) {
          obj.brightness_current = newValue
          ps_1[obj.actionControl + '_Brightness'] = newValue;
          obj.flag = 'current'
        }
      }
    }
  })

  defineRule({
    whenChanged: obj.btn,
    then: function (newValue, devName, cellName) {
      var click_action = getButtonClickType(cellName)
      switch(click_action) {
        case "Single": 
        if (dev[obj.actionControl] == false) {
          dev[obj.brightness] = obj.brightness_current
          dev[obj.actionControl] = true
          obj.flag = 'current'
        }
        else {
          dev[obj.actionControl] = false
        }
        break
      
        case "Double":  
        if (dev[obj.actionControl] == false) {
          obj.flag = 'high'
          dev[obj.brightness] = obj.brightness_high
          dev[obj.actionControl] = true
        }
        else if (dev[obj.actionControl] && obj.flag == 'high' ) {
          obj.flag = 'current'
          dev[obj.brightness] = obj.brightness_current
        }
        else if (dev[obj.actionControl] && obj.flag == 'current' ) {
          obj.flag = 'high'
          dev[obj.brightness] = obj.brightness_high
        }
        break

        case "Long":  
        dev[obj.actionControl] = false
        break

      }
    }
  })
}

 // функция управление светильниками и светодиодными лентами с диммированием и датчиком движения
function  lightController_6 (obj) {
  //obj.flag == 'current' || 'high' || 'night' || '...'

  obj.sensor.rule = defineRule({
    whenChanged: obj.sensor.motion,
    then: function (newValue) {
      if ((dev[obj.sensor.Illuminance] < obj.sensor.setpoint_Illuminance) && (newValue > obj.sensor.setpoint_motion) && dev[obj.actionControl] == false && obj.flag == 'night'){
    // obj.flag = 'night'
     dev[obj.brightness] = obj.brightness_night_mode
     dev[obj.actionControl] = true

     resetTimerTimeout (obj.timer_1.id)

     resetTimerInterval (obj.timer.id)

     obj.timer.id = setInterval(function () {
      //debug ("setInterval {}".format(obj.timer.id))
      if ((dev[obj.sensor.max_motion] < obj.sensor.setpoint_motion && obj.flag == 'night')) {
        resetTimerInterval (obj.timer.id)
        obj.flag = 'night'
        dev[obj.actionControl] = false
        enableRule(obj.sensor.rule)
      }
    }, obj.timer.time);

        disableRule(obj.sensor.rule)
      }
      
  }
  })

setTimeout (function(){
  defineRule({
    whenChanged: obj.actionControl,
    then: function(newValue) {
if (!newValue && obj.flag != 'night') {
  obj.timer_1.id = setTimeout(function(){
    obj.flag = 'night'
   // debug(obj.flag)
  }, obj.timer_1.time * 1000)
}
    }
  })
}, 0)



  defineRule({
    whenChanged: obj.brightness,
    then: function(newValue) {
      if (newValue) {
        if ((obj.flag !='high') && (obj.flag != 'night')&& (obj.flag != '...')) {
          obj.brightness_current = newValue
          ps_1[obj.actionControl + '_Brightness'] = newValue;
          obj.flag = 'current'
        }
      }
    }
  })

  defineRule({
    whenChanged: obj.btn,
    then: function (newValue, devName, cellName) {
      var click_action = getButtonClickType(cellName)

      switch(click_action) {
        case "Single": 
        if (dev[obj.actionControl] == false) {
          dev[obj.brightness] = obj.brightness_current
          dev[obj.actionControl] = true
          obj.flag = 'current'
          resetTimerTimeout (obj.timer_1.id)
          resetTimerInterval (obj.timer.id)
          disableRule(obj.sensor.rule)
        }
        else if (dev[obj.actionControl] == true && obj.flag == 'night') {
          dev[obj.brightness] = obj.brightness_current
          dev[obj.actionControl] = true
          obj.flag = 'current'
          resetTimerTimeout (obj.timer_1.id)
          resetTimerInterval (obj.timer.id)
          disableRule(obj.sensor.rule)
        }
        else {
          dev[obj.actionControl] = false
          resetTimerInterval (obj.timer.id)
          enableRule(obj.sensor.rule)
        }
        break
      
        case "Double":  
        if (dev[obj.actionControl] == false) {
          obj.flag = 'high'
          dev[obj.brightness] = obj.brightness_high
          dev[obj.actionControl] = true
        }
        else if (dev[obj.actionControl] && obj.flag == 'high' ) {
          obj.flag = 'current'
          dev[obj.brightness] = obj.brightness_current
        }
        else if (dev[obj.actionControl] && obj.flag != 'high' ) {
          obj.flag = 'high'
          dev[obj.brightness] = obj.brightness_high
        }
        break

        case "Long":  
        dev[obj.actionControl] = false
        break

      }
    }
  })
}




function monitoring (obj) {
var master = obj.master
var slave = obj
defineRule ({
  whenChanged: master.brightnessControl,
  then: function (newValue) {
if (newValue == master.brightness_current){
dev[slave.brightness] = slave.brightness_current
dev[slave.actionControl] = true
}
else if (newValue == master.brightness_high){
  dev[slave.brightness] = slave.brightness_high
  dev[slave.actionControl] = true
}
else if (newValue == master.brightness_night_mode){
  dev[slave.brightness] = slave.brightness_night_mode
  dev[slave.actionControl] = true
}
else if (newValue == 0){
  dev[slave.actionControl] = false
}
  }
})
}




function  resetTimerInterval (timerId) {
  if (timerId) {
    debug ("resetTimerInterval timerId = {}".format(timerId))
    clearInterval(timerId)
    timerId = null
  }
}

function  resetTimerTimeout (timerId) {
  if (timerId) {
    debug ("resetTimerTimeout timerId = {}".format(timerId))
    clearTimeout(timerId)
    timerId = null
  }
}

function delayedEnableRule (rule,  obj, time, activaited) {
setTimeout(function(){
  if (!dev[obj]) {
    debug("rule = {}, obj = {}".format(rule, obj))
    enableRule(rule)
  }
}, time)
}

function getSetpointTimer (flag, time_1, time_2) {
if (flag =='night') {
  return (time_1 * 1000)
}
else {
  return (time_2 * 1000)
}
}


function processHACommand (obj) {
  var x = 2
   // реагирует на изменение яркости виртуального устройства, которое в свою очередь получает значения яркость с HomeAssistante
   defineRule({
    whenChanged: obj.brightness,
    then: function(newValue) {
      if (newValue) {
       //  debug(obj.timer.id)
        debug ("fn: obj.brightness flag = {}".format(obj.flag))
      if  (obj.hasOwnProperty('timer')) {
        resetTimerInterval (obj.timer.id)
      }
        obj.brightness_current = newValue
      }
    }
  })

// реагирует на изменения виртуального устройства, которое в свою очередь получает команду с HomeAssistante
  defineRule({
    whenChanged: obj.command, 
    then: function(newValue) {
      if  (obj.hasOwnProperty('timer')) {
        resetTimerInterval (obj.timer.id)
      }
      if (newValue == 0) {
        if (obj.flag == 'night') { // если свет включен в ночном режим, тогда включаем свет в текущую яркость
          obj.flag = 'current'
          dev[obj.brightnessControl] = obj.brightness_current
        }
        else {
          dev[obj.brightnessControl] = 0
          if (obj.hasOwnProperty('sensor')) {
            delayedEnableRule(obj.sensor.rule, obj.brightnessControl, 2000)
          }
        }
      }
      else if (newValue == 1) {
          dev[obj.brightnessControl] = obj.brightness_current
          obj.flag = 'current'
      }
         dev[obj.command] = x // устанавливается нейтральное значение
              }
            })
}





/*
lightController_1  описание логики работы функции:

                  Инициализация и конфигурация объекта управления
                  Функция принимает объект obj, в котором заданы исходные параметры:
                  • Каналы сенсоров (освещённость, движение, максимальное движение)
                  • Пороговые значения (setpoint_Illuminance, setpoint_motion)
                  • Режимы работы: флаг (например, “night”, “current”, “high”, …)
                  • Настройки таймеров и значений яркости для различных режимов

                  Правило по изменению датчика движения
                  Определяется правило (с помощью defineRule), которое отслеживает изменение показателя датчика движения. Если освещённость ниже заданного порога и значение движения превышает порог, то в зависимости от текущего режима (флаг объекта) выполняется переключение яркости:

                  Если режим «night» – устанавливается яркость для ночного режима
                  Если «current» – текущая яркость
                  Если «high» – высокая яркость
                  После срабатывания правило отключается, чтобы предотвратить повторное срабатывание до следующего разрешения
                  Правило по изменению яркости управления (brightnessControl)
                  При изменении яркости производится расчет задержки (через getSetpointTimer) и установка интервала таймера:

                  Если новая яркость ненулевая – включается состояние устройства, таймер периодически проверяет, снизилось ли значение максимального движения до порога. Если да, то – свет гаснет и правило для датчика движения снова включается
                  Если новая яркость равна нулю – свет считается выключенным, состояние меняется на отключённое, и через заданное время (в таймауте) флаг сбрасывается в «night»
                  Правило изменения яркости по внешнему сигналу (brightness)
                  Если поступает новое значение яркости, а режим ещё не является «high» или «night», то текущее значение яркости сохраняется, передаётся на выход и флаг переключается в «current». После этого значение яркости в объекте сбрасывается для повторного срабатывания правила

                  Правило по команде (command)
                  При изменении значения команды выполняется сброс таймера. Если команда равна 0, то в зависимости от текущего флага:

                  Если в режиме «night» – переключается в «current» и возвращается сохранённая яркость
                  Иначе – свет выключается и с задержкой снова включается правило датчика движения
                  Значение команды затем устанавливается в нейтральное (x)
                  Правило по нажатию кнопки (btn)
                  Обрабатывается тип нажатия (Single, Double, Long) через getButtonClickType:

                  Single click:
                  • Если свет выключен – включается режим «current» с сохранённой яркостью
                  • Если свет уже включен (в режимах «high», «current» или альтернативном «…») – выключается свет и с задержкой включается правило датчика
                  • Если в режиме «night» – переключение в «current»
                  Double click:
                  • Переключение между режимом «high» и «current»
                  Long click:
                  • Выключение света и отложенное включение правила датчика



*/


/*
Датчики движения

прихожая wb-msw-v4_220
гардероб 1 wb-msw-v4_179
гардероб 2 wb-msw-v4_139
коридор 1 эт. wb-msw-v4_44
туалет wb-msw-v4_134
душевая 1 эт. wb-msw-v4_46
кухня wb-msw-v4_195

прачка wb-msw-v4_91
ванная wb-msw-v4_31
галерея wb-msw-v4_190
душевая 2 эт. wb-msw-v4_100
гардероб 3 (2эт.) wb-msw-v4_96
*/



