// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
//test api    
     //BASE_URL: "http://10.199.2.14:8090/"  ,
     //
      //      APIEndpoint: "http://crm.dynamictechnomedicals.com:8082/" //old     
       APIEndpoint: "http://localhost:5216/"
      // APIEndpoint: "http://crm.dynamictechnomedicals.com:8082/"
     //APIEndpoint: "http://115.243.53.36:8078/" //new
    //  //live
       //live api
//        BASE_URL: "http://crm.dynamictechnomedicals.com:8081/"  ,
// APIEndpoint: "http://crm.dynamictechnomedicals.com:8082/"
// // BASE_URL: "http://210.212.233.227:8081/"  ,
// APIEndpoint: "http://210.212.233.227:8082/"


};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
