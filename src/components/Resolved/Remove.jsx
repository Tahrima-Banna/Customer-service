import React from 'react';

const Remove = ({ removes, handleRemove }) => {
  return (
    <div>
      <div className="card bg-white w-full md:w-96 mb-4 shadow">
        <div className="card-body py-3 flex justify-between items-center">
          <p className="card-title font-bold text-lg">{removes.customer}</p>
          {/* Delete button */}
          <button
            onClick={() => handleRemove(removes.id)} 
            className="btn btn-sm bg-red-500 text-white rounded-md"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Remove;


