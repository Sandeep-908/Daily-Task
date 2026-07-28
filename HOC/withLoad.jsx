// Implement Loading HOC 
function withLoading(WrappedComponent){
    function LoadingCompo(){
        const isLoading=false;
        if (isLoading){
            return <h2>Loading..</h2>
        }
        return <WrappedComponent/>
    }
    return LoadingCompo;
}
export default withLoading;