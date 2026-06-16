const sampleListings = [
    {
      title: "Nexon",
      description: "Automatic, CNG, 5-Seater",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz0pfKScGnOscvTo_ngWCE2iLskBjaaN6ThQ&s",
      
      price: 1600,
      location: "Delhi",
      brand: "Tata",
      status: "available"
    },
    {
      title: "Beat",
      description: "Manual, Petrol, 5-Seater",
      image: "https://m.media-amazon.com/images/I/61VMtJrPcvL.jpg",
      
      price: 1200,
      location: "Haryana",
      brand: "Chevrolet",
      status: "available"   
    },
    {
      title: "Seltos",
      description: "Manual, Petrol, 5-Seater",
      image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/200561/seltos-exterior-right-front-three-quarter.jpeg?isig=0&q=80",
      
      price: 1000,
      location: "Haryana",
      brand: "Kia",
      status: "available" 
    },
   {
      title: "Scorpio",
      description: "Manual, Diesel, 7-Seater",
      image: "https://images.pexels.com/photos/29057945/pexels-photo-29057945/free-photo-of-white-suv-on-a-scenic-indian-highway.jpeg?auto=compress&cs=tinysrgb&w=600",
      
      price: 1700,
      location: "Uttar Pradesh",
      brand: "Mahindra",
      status: "available"  
    },
    {
      title: "Harrier",
      description: "Manual, Diesel, 7-Seater",
      image: "https://wallpapercave.com/wp/wp4181249.png",
    
      price: 1800,
      location: "Uttarakhand",
      brand: "Tata",
      status: "available"
    },
    {
      title: "Hector",
      description: "Automatic, Petrol, 5-seater",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDU1iex6TqhBy6niC5Mw2dPJ7l1kJYcdSwQQ&s",
     
      price: 2100,
      location: "Uttarakhand",
      brand: "MG",
      status: "available"
    },
    {
      title: "Fortuner",
      description: "Manual, Petrol, 7-seater",
      image: "https://media.istockphoto.com/id/1210467990/photo/toyota-fortuner.jpg?s=612x612&w=0&k=20&c=BnLeC2tZYBNfMgUKMrA4bEbdCdQG9nr0vUMxMhckITI=",
      price: 2800,
      location: "Uttar Pradesh",
      brand: "Toyota",
      status: "available"
    },
    {
      title: "Bolero",
      description: "Manual, Diesel, 7-seater",
      image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/131179/bolero-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80",
      
      price: 2500,
      location: "Haryana",
      brand: "Mahindra",
      status: "available"  
},
    {
      title: "Jimny",
      description: "Automatic, Petrol, 4-seater",
      image: "https://i.ebayimg.com/images/g/yboAAOSwLjdh4AL9/s-l1200.jpg",
     
      price: 1000,
      location: "Himachal Pradesh",
      brand: "Maruti Suzuki",
      status: "available",
    },
    {
      title: "Innova",
      description: "Manual, Diesel, 7-Seater",
      image: "https://www.bhmpics.com/downloads/innova-Wallpapers/3.wp3119881.jpg",
     
      price: 1800,
      location: "Punjab",
      brand: "Toyota",
      status: "available"
  },
    {
      title: "Ertiga",
      description: "Manual, CNG, 7-Seater",
      image: "https://financialexpresswpcontent.s3.amazonaws.com/uploads/2018/06/maruti-ertiga-1-medium.jpg",
      
      price: 1200,
      location: "Gurgaon",
      brand: "Maruti Suzuki",
      status: "available",
    },
    {
      title: "Sumo",
      description: "Manual, Diesel, 7-Seater",
      image: "https://imgd.aeplcdn.com/370x208/cw/ec/10752/Tata-Sumo-Gold-Exterior-151198.jpg?wm=0&q=80",
     
      price: 1000,
      location: "Noida",
      brand: "Tata",
      status: "available"
    },
    {
      title: "Carens",
      description: "Manual, Petrol, 7-Seater",
      image: "https://www.kia.com/content/dam/kia2/in/en/images/360vr/carens/tyw7k8g1utt169/exterior/mpb/08-d.png",
    
      price: 1200,
      location: "Delhi",
      brand: "Kia",
      status: "available"  
    },
    {
      title: "Alto K10",
      description: "Automatic, CNG, 5-Seater",
      image: "https://www.varunmaruti.com/uploads/products/colors/altok-10-metallic-speedy-blue.png",
     
      price: 600,
      location: "Delhi",
      brand: "Maruti Suzuki",
      status: "available",
    },
    {
      title: "WagonR",
      description: "Automatic, CNG, 5-Seater",
      image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/112947/wagon-r-2022-exterior-left-front-three-quarter.jpeg?isig=0&q=80",
     
      price: 700,
      location: "Uttar Pradesh",
      brand: "Maruti Suzuki",
      status: "available",
    },
    {
      title: "Santro",
      description: "Automatic, Petrol, 5-Seater",
      image: "https://www.carandbike.com/_next/image?url=https%3A%2F%2Fimages.carandbike.com%2Fcar-images%2Fgallery%2Fhyundai%2Fnew-santro%2Fexterior%2Fnewsantro-front-view.jpg&w=640&q=75",
      
      price: 900,
      location: "Haryana",
      brand: "Hyundai",
      status: "available" 
    },
    {
      title: "Kwid",
      description: "Manual, Petrol, 5-Seater",
      image: "https://images.drivespark.com/ph-big/2019/10/renault-kwid-exterior-9.jpg",
      
      price: 1600,
      location: "Delhi",
      brand: "Renault",
      status: "available" 
  },
    {
      title: "i-10",
      description:
        "Automatic, Petrol, 5-Seater",
      image: "https://w0.peakpx.com/wallpaper/399/115/HD-wallpaper-hyundai-i10-2019-compact-hatchback-new-white-i10-exterior-front-view-i10-play-hyundai.jpg",
      
      price: 1000,
      location: "Haryana",
      brand: "Hyundai",
      status: "available" 
    },
    {
      title: "City",
      description: "Manual, Petrol, 5-Seater",
      image: "https://wallpapercave.com/wp/wp1972506.jpg",
     
      price: 1800,
      location: "Delhi",
      brand: "Honda",
      status: "available",
    },
    {
      title: "Dzire",
      description: "Automatic, CNG, 5-Seater",
      image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Dzire/11387/1731318279714/front-left-side-47.jpg",
      price: 1200,
      location: "Uttar Pradesh",
      brand: "Maruti Suzuki",
      status: "available"
    },
    {
      title: "Ciaz",
      description: "Automatic, Petrol, 5-Seater",
      image: "https://images.91wheels.com/assets/c_images/gallery/maruti/ciaz/maruti-ciaz-1-1598015948.jpg?w=480&q=60?w=1080&q=60",
     
      price: 1100,
      location: "Uttarakhand",
      brand: "Maruti Suzuki",
      status: "available"
    },
    {
      title: "Amaze",
      description: "Automatic, Petrol, 5-Seater",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSm08cLA8phnlHXhpw1vdOMtuXcSBP_2vhPA&s",
     
      price: 1500,
      location: "Delhi",
      brand: "Honda",
      status: "available"
    },
    {
      title: "i-20",
      description: "Automatic, Petrol, 5-Seater",
      image: "https://w0.peakpx.com/wallpaper/181/24/HD-wallpaper-hyundai-hyundai-i20.jpg",
      price: 1000,
      location: "Haryana",
      brand: "Hyundai",
      status: "available" 
  },
    {
      title: "Swift",
      description: "Automatic, CNG, 5-Seater",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr4Q1CBafbhnZ3vAef7IeObIn3V77ShNsk3Q&s",
  
      price: 1600,
      location: "Delhi",
      brand: "Maruti Suzuki",
      status: "available"
    },
    {
      title: "XUV700",
      description: "Automatic, Petrol, 7-Seater",
      image: "https://mahindra.co.za/wp-content/uploads/2024/07/Everest-White_07.png.png",
      
      price: 2500,
      location: "Gurgaon",
      brand: "Mahindra",
      status: "available"  
    },
    {
      title: "A4",
      description: "Automatic, Petrol, 5-Seater",
      image: "https://wallpapercat.com/w/full/8/1/b/1681611-1920x1200-desktop-hd-audi-a4-background-image.jpg",
      price: 5500,
      location: "Delhi",
      brand: "Audi",
      status: "available"
    },
    {
      title: "X1",
      description: "Automatic, Petrol, 5-Seater",
      image: "https://c4.wallpaperflare.com/wallpaper/253/55/680/bmw-bmw-x1-car-luxury-car-wallpaper-preview.jpg",
      
      price: 6500,
      location: "Gurgaon",
      brand: "BMW",
      status: "available"
    },
    {
      title: "Cooper",
      description: "Automatic, Petrol, 4-Seater",
      image: "https://c4.wallpaperflare.com/wallpaper/766/591/639/background-mini-mini-cooper-wallpaper-preview.jpg",
      price: 4000,
      location: "Noida",
      brand: "MINI",
      status: "available"
    },
    {
      title: "Q3",
      description: "Automatic, Petrol, 5-Seater",
      image: "https://w0.peakpx.com/wallpaper/3/1002/HD-wallpaper-2020-audi-q3-sportback-s-line-color-pulse-orange-front-three-quarter-car.jpg",
      
      price: 7500,
      location: "Delhi",
      brand: "Audi",
      status: "available"
    },
  ];
  
  module.exports = { data: sampleListings };