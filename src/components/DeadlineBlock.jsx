const DeadlineBlock = ({
    showDeadlineInput, 
    deadline, 
    setDeadline, 
    setShowDeadlineInput,
}) => {
    return (   
    <>
    {showDeadlineInput && (
        <div className="flex items-center gap-2 mt-2 text-gray-500">
        <input 
            type="datetime-local" 
            value={deadline} 
            onChange={(e) => setDeadline(e.target.value)} 
            className="flex-1 p-2 border border-blue-700 rounded"
        />
        <button 
            type="button" 
            onClick={() => {
                setDeadline("");
                setShowDeadlineInput(false);
        }} 
            className="p-2 hover:text-gray-700 cursor-pointer" 
        >
            Відмінити
        </button>
       </div>
       )}
       {!showDeadlineInput && (     
        <button 
            type="button" 
            onClick={() => {
                setShowDeadlineInput(true);
        }} 
            className="self-start text-blue-500 hover:text-blue-700 text-sm" 
        >
            + Додати дедлайн
        </button> 
       )}
    </>    
    );
}

export default DeadlineBlock;