const DeleteConfirmModal = ({
    onCancel, 
    onConfirm, 
    message, 
    deletingId, 
    isDeletingCompleted,
}) => {

    const showModal = deletingId || isDeletingCompleted;
if(!showModal) return null;

    return (
    <>
    <div className="fixed inset-0">
        <div className="z-4 absolute inset-0 bg-black/50 backdrop-blur-xs"></div>
        <div className="z-5 relative flex justify-center items-center p-4 h-full">
            <div className="bg-white dark:bg-gray-800 shadow-xl mx-4 p-6 rounded-lg w-full max-w-md text-gray-800 dark:text-white">
                <h3 className="mb-4 font-bold text-xl">
                    Підтвердження видалення
                </h3>
                <p className="mb-6">{message}</p>
                <div className="flex justify-end gap-3">
                    <button 
                        onClick={onCancel} 
                        className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 px-4 py-2 rounded transition-colors cursor-pointer">
                            Відміна
                      </button>
                    <button 
                        onClick={onConfirm} 
                        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white transition-colors cursor-pointer">
                            Видалити
                    </button>
                </div>
            </div>
        </div>
    </div>
    </>
    );
};

export default DeleteConfirmModal;