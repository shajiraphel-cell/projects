import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { CommonModule } from '@angular/common';
import { Observable, throwError } from 'rxjs'; // Import throwError
import { retry, catchError } from 'rxjs/operators';
//const { Storage, BackgroundTask } = Plugins;
@Injectable({
  providedIn: 'root'
})
export class AuthService {

//private apiUrl = 'https://your-api-url.com';
base_path = environment.APIEndpoint+'api/login';
//base_path2 = environment.APIEndpoint+'api/Download';
  //public currentUser: Observable<any>;
  //base_path = environment.APIEndpoint+'api/Token';
  //base_path2 = environment.APIEndpoint+'api/Download';
  private readonly LOGIN_TIME_KEY = 'loginTime';

constructor(private http: HttpClient) { }

  // 1. ADD THIS METHOD
  handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Backend returned an unsuccessful response code
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
/*
  userAuthentication(credentials: { email: string, password: string,rememberMe: string,appversion: string }) {
    // Returns an Observable that emits the API response (e.g., a JWT token)
    return this.http.post(`${this.base_path}`, credentials);
  }
*/
  userAuthentication(userName : string, password : string,rememberMe : boolean,appversion : string): Observable<any> {
    let xbody = {
      empcode: userName,
      password: password
      ,rememberMe:rememberMe          
    }
    var headers = new HttpHeaders();
    headers.append("No-Auth", 'True');
    headers.append("Access-Control-Allow-Origin",'*');
    headers.append('Content-Type', 'application/json' );
    
  var reqHeader = new HttpHeaders({ 'No-Auth': 'True','Content-Type': 'application/json' });
  return this.http
  .post<any>(this.base_path, JSON.stringify(xbody), { headers: reqHeader })
  .pipe(
    retry(2),
    catchError(this.handleError)
  )

}

/*
  public currentUser: Observable<any>;
  base_path = environment.APIEndpoint+'api/Token';
  base_path2 = environment.APIEndpoint+'api/Download';
  private readonly LOGIN_TIME_KEY = 'loginTime';

  httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json'
  })
}

constructor(private http: HttpClient){}
  //05052023
  changePassword(empcode,newpassword,userToken:string): Observable<any> {
    var httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' +  userToken
      })
    }

    return this.http
      .get<any>(this.base_path + '/' + empcode+ '/' + newpassword, httpOptions)
      .pipe(
        retry(2),
        catchError(this.handleError)
      )
  }

  // Handle API errors
  handleError(error: HttpErrorResponse) {
    if (error.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
    
      console.error('An error occurred:', error.error.message);
      return throwError(error.error.message
        );
    } else {
      // The backend returned an unsuccessful response code.
      // The response body may contain clues as to what went wrong,
    
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
        return throwError(
          `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    // return an observable with a user-facing error message
    return throwError(
      'Something bad happened; please try again later.');
  };
updatedeviceinfo(mobileinfo): Observable<any> {

//




var reqHeader = new HttpHeaders({ 'No-Auth': 'True','Content-Type': 'application/json' });
return this.http
.post<any>(this.base_path+"/PostDeviceData", JSON.stringify(mobileinfo), { headers: reqHeader })
.pipe(
retry(2),
catchError(this.handleError)
)
//


    
  }
  fetchappsettings(userToken): Observable<any> {

    var httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' +  userToken
      })
    }


    return this.http
      .get<any>(this.base_path2 , httpOptions)
      .pipe(
        retry(2),
        catchError(this.handleError)
      )
   
  }
  //
  getmenu(loginid): Observable<any> {
    var httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',      
      })
    }

    return this.http
      .get<any>(this.base_path + '/' + loginid, httpOptions)
      .pipe(
        retry(2),
        catchError(this.handleError)
      )

    // var reqHeader = new HttpHeaders({ 'No-Auth': 'True','Content-Type': 'application/json' });
        
    
    // return this.http
    //   .get<any>(this.base_path + '/' + loginid, { headers: reqHeader })
    //   .pipe(
    //     retry(2),
    //     catchError(this.handleError)
    //   )
  }
  forgotPassword(username): Observable<any> {

    var httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'No-Auth': 'True'
      })
    }
  
    
    return this.http
      .get<any>(this.base_path + '/' + username, httpOptions)
      .pipe(
        retry(2),
        catchError(this.handleError)
      )

   
  }
  //
  userAuthentication(userName, password,rememberMe): Observable<any> {
    let xbody = {
      empcode: userName,
      password: password
      ,rememberMe:rememberMe          
    }
    var headers = new HttpHeaders();
    headers.append("No-Auth", 'True');
    headers.append("Access-Control-Allow-Origin",'*');
    headers.append('Content-Type', 'application/json' );
    
  var reqHeader = new HttpHeaders({ 'No-Auth': 'True','Content-Type': 'application/json' });
  return this.http
  .post<any>(this.base_path, JSON.stringify(xbody), { headers: reqHeader })
  .pipe(
    retry(2),
    catchError(this.handleError)
  )
 
}private getCurrentTime(): number {
  return new Date().getTime();
}

// Function to get the stored login time
private async getStoredLoginTime(): Promise<number> {
  const loginTime = await Storage.get({ key: this.LOGIN_TIME_KEY });
  return loginTime && loginTime.value ? parseInt(loginTime.value, 10) : null;
}

// Function to store the login time
private async storeLoginTime(): Promise<void> {
  await Storage.set({ key: this.LOGIN_TIME_KEY, value: this.getCurrentTime().toString() });
}

// Function to clear the stored login time
private async clearLoginTime(): Promise<void> {
  await Storage.remove({ key: this.LOGIN_TIME_KEY });
}

// Function to check if the user is logged in
async isLoggedIn(): Promise<boolean> {
  const loginTime = await this.getStoredLoginTime();
  return !!loginTime;
}

// Function to perform login
async login(): Promise<void> {
  await this.storeLoginTime();
}

// Function to perform logout
async logout(): Promise<void> {
  await this.clearLoginTime();
  // Other logout logic
}

// Function to check for day change and logout if necessary
async checkDayChangeAndLogout(): Promise<void> {
  const storedLoginTime = await this.getStoredLoginTime();
  if (storedLoginTime) {
    const currentTime = this.getCurrentTime();
    const oneDayInMillis = 24 * 60 * 60 * 1000; // One day in milliseconds
    if (currentTime - storedLoginTime >= oneDayInMillis) {
      await this.logout();
    }
  }
}

// Function to start day change detection (e.g., on platform ready)
startDayChangeDetection(): void {
  BackgroundTask.beforeExit(async () => {
    await this.checkDayChangeAndLogout();
    return { continueTask: true };
  });
}
*/
/*
  constructor(private http: HttpClient) {}

  login(credentials: { email: string, password: string }) {
    // Returns an Observable that emits the API response (e.g., a JWT token)
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }


  register(user: User) {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  }*/
/*
  login(email: string, password: string): boolean {
    let users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }
    return false;
  }

  getCurrentUser(): User {
    return JSON.parse(localStorage.getItem('currentUser') || '{}');
  }

  logout() {
    localStorage.removeItem('currentUser');
  }*/
}