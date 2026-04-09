import { FaCode, FaPaintBrush, FaMobileAlt, FaCamera } from "react-icons/fa";

export default function Services() {
  const data = [
    { icon: <FaPaintBrush />, title: "Web Design" },
    { icon: <FaCode />, title: "Web Development" },
    { icon: <FaMobileAlt />, title: "Mobile Apps" },
    { icon: <FaCamera />, title: "Photography" },
  ];

  return (
    <>
      <h4 className="mt-5">What I'm Doing</h4>
      <div className="row mt-3">
        {data.map((item, i) => (
          <div className="col-md-6 mb-3" key={i}>
            <div className="card service-card">
              <div className="card-body">
                <div className="icon">{item.icon}</div>
                <h5>{item.title}</h5>
                <p>High-quality professional service.</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}