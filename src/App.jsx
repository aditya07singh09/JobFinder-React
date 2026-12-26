import './App.css';
import Card from './Component/Card';

const App = () => {

   const jobs = [
  {
    id: 1,
    brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India",
  },
  {
    id: 2,
    brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$95/hr",
    location: "Bangalore, India",
  },
  {
    id: 3,
    brandLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Hyderabad, India",
  },
  {
    id: 4,
    brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "React.js Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$105/hr",
    location: "Mumbai, India",
  },
  {
    id: 5,
    brandLogo: "https://www.google.com/s2/favicons?domain=apple.com&sz=128",
    companyName: "Apple",
    datePosted: "10 days ago",
    post: "iOS App Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "Bangalore, India",
  },
  {
    id: 6,
    brandLogo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Remote, India",
  },
  {
    id: 7,
    brandLogo: "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128",
    companyName: "NVIDIA",
    datePosted: "4 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$125/hr",
    location: "Pune, India",
  },
  {
    id: 8,
    brandLogo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    companyName: "Adobe",
    datePosted: "6 days ago",
    post: "UX/UI Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$85/hr",
    location: "Noida, India",
  },
  {
    id: 9,
    brandLogo: "https://www.google.com/s2/favicons?domain=oracle.com&sz=128",
    companyName: "Oracle",
    datePosted: "3 weeks ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$100/hr",
    location: "Hyderabad, India",
  },
  {
    id: 10,
    brandLogo: "https://www.google.com/s2/favicons?domain=salesforce.com&sz=128",
    companyName: "Salesforce",
    datePosted: "10 weeks ago",
    post: "MERN Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$90/hr",
    location: "Bangalore, India",
  },
];
  
  return (
    <div className="parent">

{jobs.map(function(elem , idx){
  return <div key = {idx}>
<Card    brandLogo = {elem.brandLogo}   companyName = {elem.companyName}  datePosted = {elem.datePosted} 
  post = {elem.post} tag1 = {elem.tag1} tag2 = {elem.tag2} 
 pay = {elem.pay}  location = {elem. location} />


  </div>
  ;
})}
      
     
    </div>
  );
};

export default App;