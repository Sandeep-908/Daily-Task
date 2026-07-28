// Resuable HOC 
function withMessage(WrappedComponent){
    function EnhancedComponent(){
        return(
            <>
            <h1>High Order Components</h1>
            <p>Welcome To React HOC</p>
            <WrappedComponent/>
            
            </>
        );
    }
    return EnhancedComponent;
}
export default withMessage;