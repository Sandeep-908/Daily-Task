// Loading HOC 
function EmployeeList(){
    return(
        <div>
            <h2>Employee1</h2>
            <h2>Employee2</h2>
            <h2>Employee3</h2>
           
        </div>
    );
}
function withLoading(Component){
    const isLoading=false;
    return function(){
        return(
            <div>
                <h1>Loading HOC Example</h1>
                {isLoading ? <h2>Loading..</h2> : <Component/>}
            </div>

        );
    };
}
    const EmployeeData=withLoading(EmployeeList);

    function LoadingHOC(){
        return <EmployeeData/>;
    }
export default LoadingHOC;