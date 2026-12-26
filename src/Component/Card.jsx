
import { Bookmark } from 'lucide-react';

const Card = (props)=>{
    return (
  <article className="card">
 <div>       <div className="top">
          <img
            src={props.brandLogo}
            alt="Company logo"
          />
          <button type="button">
            Save <Bookmark aria-hidden="true" />
          </button>
        </div>

        <div className="center">
          <div className="company-row">
            <h3>{props.companyName}</h3>
            <span>{props.datePosted}</span>
          </div>
          <h2>{props.post}</h2>
          <div className="tags">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div></div>

        <div className="bottom">
          <div>
            <h3>{props.pay}</h3>
            <p>{props.location}</p>
          </div>
          <button type="button">Apply Now</button>
        </div>
      </article>

    )
}

 export default Card;
