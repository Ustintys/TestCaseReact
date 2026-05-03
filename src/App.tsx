import CardTestCase from "./CardTestCase";
import DataCase from "./DataCase";
import './normolize.css'
import './index.css'

function TasteCaseApp() {
  return(
    <div className="inner">
      <h1 className='title'>Функциональное тестирование</h1>
      <div className="cardsInner">
      {DataCase.map(item => {
        return(
          <CardTestCase
            name={item.name}
            described={item.described}
            result={item.result}
          />
        );
    })}
      </div>
    </div>
  )

}

export default TasteCaseApp
