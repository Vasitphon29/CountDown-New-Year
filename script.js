 // Set the date we're counting down to
        const countDownDate = new Date("Jan 1, 2027 00:00:01").getTime();

        // Update the count down every 1 second
        const countdownFunction = setInterval(function() {

        // Get today's date and time
        const now = new Date().getTime();
        
        // Find the distance between now and the count down date
        const distance = countDownDate - now;

        // Time calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        const hoursNow = (Math.floor((now % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)) + 7) % 24; //GMT+7
        const minutesNow = Math.floor((now % (1000 * 60 * 60)) / (1000 * 60));
        const secondsNow = Math.floor((now % (1000 * 60)) / 1000);
        const dateNow = new Date();

        // Display the result in the element with id="countdown"
        // Ex.Display format: 0:01:12:12 (days:hours:minutes:seconds)
        document.getElementById("clock").innerHTML = String(dateNow.getDate()).padStart(2, '0') + "/" +
            String(dateNow.getMonth() + 1).padStart(2, '0') + "/" +
            dateNow.getFullYear() + " " +
            String(hoursNow).padStart(2, '0') + ":" + 
            String(minutesNow).padStart(2, '0') + ":" + 
            String(secondsNow).padStart(2, '0'); 
        document.getElementById("countdown").innerHTML =  String(days).padStart(3, '0') + ":" + 
            String(hours).padStart(2, '0') + ":" + 
            String(minutes).padStart(2, '0') + ":" + 
            String(seconds).padStart(2, '0');
                
        // If the count down is over, write some text 
        if (distance < 0) {
            clearInterval(countdownFunction);
            document.getElementById("countdown").innerHTML = "HAPPY NEW YEAR 2027!";
    }
}, 1000);   