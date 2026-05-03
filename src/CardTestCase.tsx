type TestCaseProps = {
  name: string;
  described: string;
  result: string;
}

function CardTestCase(props: TestCaseProps) {

  const {name, described, result} = props;

  return (
        <div className="card">
          <h3>Название:<br/> {name}</h3>
          <h4>Шаги воспроизведения:</h4>
          <p>{described}</p>
          <h4>Ожидаемый результат:</h4>
          <p>{result}</p>
        </div>
  )
}

export default CardTestCase;