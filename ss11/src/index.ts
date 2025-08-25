// class Audience {
//     static counter = 1;
//     id:number;
//     name:string;
//     email:string;
//     phone:string;
//     constructor(name:string, email:string, phone:string) {
//         this.id = Audience.counter++;
//         this.name = name;
//         this.email = email;
//         this.phone = phone;
//     }
//     getDetails(): string {
//         return `Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}`;
//     }
// }

// abstract class Movie{
//     static counter = 1;
//     id:number;
//     title:string;
//     genre:string;
//     ticketPrice:number;
//     isShowing:boolean;
//     constructor(title:string, genre:string, ticketPrice:number) {
//         this.id = Movie.counter++;
//         this.title = title;
//         this.genre = genre;
//         this.ticketPrice = ticketPrice;
//         this.isShowing = false;
//     }

//     startShow():void{
//         this.isShowing = true;
//     }

//     stopShowing():void{
//         this.isShowing = false;
//     }

//     abstract calculateTicketCost(quantity:number):number;
//     abstract getSpecialOffer():string[];
//     abstract getMovieInfo():string;
// }

// class _Action extends Movie{
//     getSpecialOffer(): string[] {
//         return ["Buy 1 Get 1 Free", "20% off for kids"];
//     }

//     getMovieInfo(): string {
//         return'Mo ta phim:phim hanh dong gay can,ky xao hoanh trang';
//     }

//     calculateTicketCost(quantity: number): number {
//         return this.ticketPrice * quantity;
//     }
// }

// class _Comedy extends Movie{
//     getSpecialOffer(): string[] {
//         return ["giam 10% cho nhom tren 4 nguoi"];
//     }

//     getMovieInfo(): string {
//         return'Mo ta phim:phim hai huoc vui nhon,thich hop cho gia dinh';
//     }

//     calculateTicketCost(quantity: number): number {
//         let root_price = this.ticketPrice * quantity;
//         return quantity>4?root_price*0.9:root_price;
//     }
// }

// class _Animation extends Movie{
//     getSpecialOffer(): string[] {
//         return ["giam gia cho tre em duoi 12 tuoi"];
//     }

//     getMovieInfo(): string {
//         return'phim hoat hinh voi hinh anh song dong';
//     }

//     calculateTicketCost(quantity: number): number {
//         const input = prompt("Nhap so luong tre em duoi 12 tuoi:");
//         const count = input !== null ? Number(input) : 0;
//         if (!isNaN(count) && quantity >= count) {
//             return this.ticketPrice * (quantity - count);
//         }
//         return this.ticketPrice * quantity;
//     }
// }

// class TicketBooking{
//     static counter = 1;
//     bookingId:number;
//     audience:Audience;
//     movie:Movie;
//     quantity:number;
//     totalPrice:number;
//     constructor(audience:Audience,movie:Movie,quantity:number,totalPrice:number){
//         this.bookingId = TicketBooking.counter++;
//         this.audience = audience;
//         this.movie = movie;
//         this.quantity = quantity;
//         this.totalPrice = totalPrice;
//     }
//     getDetails(): string {
//         return `Booking ID: ${this.bookingId}, Audience: ${this.audience.getDetails()}, Movie: ${this.movie.getMovieInfo()}, Quantity: ${this.quantity}, Total Price: ${this.totalPrice}`;
//     }
// }

// class Cinema{
//     movie:Movie[]=[];
//     audiences:Audience[]=[];
//     bookings:TicketBooking[]=[];
    
//     addAudience(name:string,email:string,phone:string):Audience{
//         let newAudience = new Audience(name, email, phone);
//         this.audiences.push(newAudience);
//         return newAudience;
//     }
//     addMovie(movie:Movie):void{
//         this.movie.push(movie);
//     }

//     bookTicket(audience:Audience,movie:Movie,quantity:number):TicketBooking | null{
//         let findAudienceById = this.audiences.find(item => item.id === audience.id);
//         let findMovieById = this.movie.find(item => item.id === movie.id);
//         if(findAudienceById && findMovieById && findMovieById.isShowing) {
//             let new_ticketBooking = new TicketBooking(findAudienceById,findMovieById,quantity,findMovieById.calculateTicketCost(quantity));
//             return new_ticketBooking;
//         }
//         return null;
//     }

//     cancelMovie(movie: Movie): void {
//         let findMovieById = this.movie.find(item => item.id === movie.id);
//         if (findMovieById) {
//             findMovieById.stopShowing();
//         }
//         else{
//             console.log("Movie not found");
//         }
//     }

//     listShowingMovie():void{
//         let result = this.movie.filter(item => item.isShowing);
//         for(let i = 0; i < result.length; i++){
//             console.log(result[i].getMovieInfo());
//         }
//     }

//     listAudienceBookings(audience: Audience): void {
//         let result
//          = this.audiences.filter(item => item.audience.id === audienceId);

//     }
// }
