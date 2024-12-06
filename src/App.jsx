import { useEffect, useRef, useState } from "react";
import Styles from "./App.module.css";
import scamimg from "./scam.png";

function App() {
  const [cashtags, setcashtags] = useState([{ name: "sassy" }]);
  const [cashamount, setcashamount] = useState("0");
  const cashamountRef = useRef();
  const payRef = useRef();
  const containerRef = useRef();
  const loadingRef = useRef();
  const scamRef = useRef();

  const addNumberToCash = (num) => {
    if (cashamount !== "0") {
      setcashamount(cashamount + num);
    } else {
      setcashamount(num);
    }
  };
  return (
    <div className="App">
      <div ref={containerRef} id={Styles.container}>
        <div></div>
        <div id={Styles.topbar}>
          <div
            onClick={() => document.documentElement.requestFullscreen()}
            id={Styles.fullscreen}
          ></div>
          <div id={Styles.pfp}></div>
        </div>
        <p ref={cashamountRef} id={Styles.cashamount}>
          ${cashamount}
        </p>
        <div id={Styles.numberpad}>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("1")}
          >
            1
          </button>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("2")}
          >
            2
          </button>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("3")}
          >
            3
          </button>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("4")}
          >
            4
          </button>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("5")}
          >
            5
          </button>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("6")}
          >
            6
          </button>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("7")}
          >
            7
          </button>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("8")}
          >
            8
          </button>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("9")}
          >
            9
          </button>
          <button className={Styles.number}>.</button>
          <button
            className={Styles.number}
            onClick={() => addNumberToCash("0")}
          >
            0
          </button>
          <button className={Styles.number}>&lt;</button>
        </div>
        <div></div>
        <div id={Styles.actions}>
          <button className={Styles.action}>Request</button>
          <button
            className={Styles.action}
            onClick={() => {
              containerRef.current.className = Styles.fadeoutClass;
              payRef.current.style.visibility = "visible";
              payRef.current.className = Styles.slideInClass;
            }}
          >
            Pay
          </button>
        </div>
        <div></div>
        <div id={Styles.navbar}>
          <p id={Styles.totalamount}>$523</p>
          <div id={Styles.card}></div>
          <div id={Styles.home}></div>
          <div id={Styles.invest}></div>
          <div id={Styles.clock}></div>
        </div>
        <div></div>
      </div>

      <div ref={payRef} id={Styles.pay}>
        <div id={Styles.payTopbar}>
          <button
            id={Styles.closePay}
            onClick={() => {
              containerRef.current.className = Styles.fadeinClass;
              payRef.current.className = Styles.slideOutClass;
              payRef.current.addEventListener(
                "animationend",
                () => (payRef.current.style.visibility = "hidden"),
                { once: true }
              );
            }}
          ></button>
          <div id={Styles.payAmountDiv}>
            <p id={Styles.payCashamount}>${cashamount}</p>
          </div>
          <button
            onClick={() => {
              loadingRef.current.style.visibility = "visible";
              loadingRef.current.className = Styles.fadeinClass;
              payRef.current.className = Styles.slideOutClass;
              payRef.current.addEventListener(
                "animationend",
                () => {
                  payRef.current.style.visibility = "hidden";
                  setTimeout(() => {
                    loadingRef.current.className = Styles.slideOutClass;
                    scamRef.current.style.visibility = "visible";
                    scamRef.current.className = Styles.fadeinClass;
                  }, 500);
                },
                { once: true }
              );
            }}
            className={Styles.payTop}
          >
            {" "}
            Pay{" "}
          </button>
        </div>
        <hr
          style={{
            opacity: "0.5",
            margin: "0",
            height: "2px",
            borderWidth: "0",
            color: "lightgray",
            backgroundColor: "lightgray",
          }}
        />
        <div id={Styles.toDiv}>
          <p id={Styles.to}>To</p>
          <input placeholder="Name, $Cashtag, Phone, Email"></input>
        </div>
        <hr
          style={{
            opacity: "0.5",
            margin: "0",
            height: "2px",
            borderWidth: "0",
            color: "lightgray",
            backgroundColor: "lightgray",
          }}
        />
        <div id={Styles.forDiv}>
          <p id={Styles.for}>For</p>
          <input placeholder="Add a note"></input>
        </div>
        <hr
          style={{
            opacity: "0.5",
            margin: "0",
            height: "2px",
            borderWidth: "0",
            color: "lightgray",
            backgroundColor: "lightgray",
          }}
        />
        <div style={{ width: "calc(100vw - 40px)" }}> </div>
      </div>
      <div ref={loadingRef} id={Styles.loading}>
        <div class={Styles.loader}></div>
      </div>
      <div ref={scamRef} id={Styles.transactionwithheld}>
        <img width={"100%"} src={scamimg} alt="My Image" />
      </div>
    </div>
  );
}

export default App;
