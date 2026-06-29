// @ts-check

const { worker } = require("node:cluster");
const { retries } = require("./playwright.config");

const config=({
  testDir: './tests',
  reporter:[
    ['line'], 
    ['html',{open:'never'}],
    ['junit',{outputFile:'test-results/result.xml'}],
    ['allure-playwright']
  ],
  retries:1,
  workers:1,
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
   use: {
    baseURL: 'https://eventhub.rahulshettyacademy.com',
  },
  projects:[
    {
      name:'safari',
      use:{
          browserName:'webkit',
          headless:false,
          screenshot:'only-on-failure',
          trace:'on',
          viewport:{width:1280,height:720}
      } 
    },
     {
      name:'chrome',
      use:{
          browserName:'chromium',
          headless:false,
          screenshot:'only-on-failure',
          trace:'on',
          viewport:{width:1280,height:720}
      } 
    }

  ]
});

module.exports=config;