console.log("Hello world");

// const is constant; document is the html file
const dateElement = document.getElementById('date');

// Simply printing
console.log(dateElement);

// let makes a variable that can change
// Date() a constructor that retrieves current date, thus, changing 
let currentDate = new Date();
console.log(currentDate);

// innerHTML posting, not retrieving
dateElement.innerHTML = currentDate;

// dateOptions for customizations
let dateOptions = { year: 'numeric', month: 'long', day: 'numeric'};
dateElement.innerHTML = currentDate.toLocaleDateString('en-US', dateOptions);

const url = 'https://twitter-trends5.p.rapidapi.com/twitter/request.php';
const options = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': '0a2dacb0e8mshef58d9db84ac470p1b896djsnf917a573dc51',
		'x-rapidapi-host': 'twitter-trends5.p.rapidapi.com',
		'Content-Type': 'application/x-www-form-urlencoded'
	},
	body: new URLSearchParams({woeid: '23424977'})
};

let graphData = [];

fetch(url, options)
.then(res => res.json())
.then(data => {
	console.log(data)

	for (let i = 0; i < 25; i++){
		graphData.push(
		{
			"name": data.trends[i].name,
			"volume": data.trends[i].volume
		})
	}

	// map method is specific to arrays and creates a new array
	let topics = graphData.map(object => {
		console.log(object);
		console.log(object.name);
		return object.name
	})

	console.log(topics)

	let volumes = graphData.map(object => {
		return object.volume
	})

	console.log(volumes);

	const myChart = document.getElementById('myChart');

	let barChart = new Chart(myChart, {
	        type: 'bar',
	        data: {
	          labels: topics,
	          datasets: [{
	            label: '# of tweets/xeets',
	            data: volumes,
	            borderWidth: 2,
	            backgroundColor: [
	                'rgba(255, 99, 132, 0.2)',
	                'rgba(255, 159, 64, 0.2)',
	                'rgba(255, 205, 86, 0.2)',
	                'rgba(75, 192, 192, 0.2)',
	                'rgba(54, 162, 235, 0.2)',
	                'rgba(153, 102, 255, 0.2)',
	                'rgba(201, 203, 207, 0.2)'
	            ],
	            borderColor: [
	                'rgb(255, 99, 132)',
	                'rgb(255, 159, 64)',
	                'rgb(255, 205, 86)',
	                'rgb(75, 192, 192)',
	                'rgb(54, 162, 235)',
	                'rgb(153, 102, 255)',
	                'rgb(201, 203, 207)'
	            ],
	            hoverBackgroundColor: [
	                'rgb(255, 99, 132)',
	                'rgb(255, 159, 64)',
	                'rgb(255, 205, 86)',
	                'rgb(75, 192, 192)',
	                'rgb(54, 162, 235)',
	                'rgb(153, 102, 255)',
	                'rgb(201, 203, 207)'
	            ]
	          }]
	        },
	        options: {
	          indexAxis: 'y',
	          scales: {
	            y: {
	              beginAtZero: true
	            }
	          }
	        }
	    });	
	})



// // dummy data to comment out in replacement of the RAPIDAPI data

// // object
// let myPost = {
//         name: "Lee Sung Kyung",
//         queryUrl: "search?q=%22Lee+Sung+Kyung%22",
//         volume: 31799,
//         followers: 3895734
//     }

//     // to access the attributes of an object, use dot notation
//     console.log(myPost);
//     console.log(myPost.name);
//     console.log(myPost.queryUrl);
//     console.log(myPost.volume);
//     console.log(myPost.followers);

// // square brackets - array (of objects) - multiple elements
// let graphData = [
//         {name: "#PorDeeReunion", queryUrl: "search?q=%23PorDeeReunion", volume: 67000},
//         {name: "#BGYO3rdAnniversary", queryUrl: "search?q=%23BGYO3rdAnniversary", volume: 27400}
//     ];

// // to access, index

// console.log(graphData);
// console.log(graphData[1]);
// console.log(graphData[1].name);

// // push method to add elements in an array
// graphData.push(myPost);
// console.log(graphData);

// // end of dummy data


// code to paste in fetch
// loops: start, stop, step