// file: /components/ResponseDisplay.js

const ResponseDisplay = ({ data, error, loading }) => {
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data) return null;

  const result = data.result;

  return (
    <div className="response-display">
      <div className="card">
        <h3>Subject Line Option 1</h3>
        <p>{result.subjectLine1}</p>
      </div>

      <div className="card">
        <h3>Subject Line Option 2</h3>
        <p>{result.subjectLine2}</p>
      </div>

      <div className="card">
        <h3>Main Email</h3>
        <p>{result.emailBody}</p>
      </div>

      <div className="card">
        <h3>Follow Up 1</h3>
        <p>{result.followUp1}</p>
      </div>

      <div className="card">
        <h3>Follow Up 2</h3>
        <p>{result.followUp2}</p>
      </div>
    </div>
  );
};

export default ResponseDisplay;