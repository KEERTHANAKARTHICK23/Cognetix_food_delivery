const FormContainer = ({ children }) => {
    return (
        <div className="container mx-auto mt-10">
            <div className="flex justify-center">
                <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default FormContainer;
