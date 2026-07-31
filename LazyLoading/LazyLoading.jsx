import {lazy,Suspense} from 'react';
const Home=lazy(() => import("./Home"));
function LazyLoading(){
    return(
        <>
    <h1>Lazy Loading</h1>
    <Suspense fallback={<h2>Loading...</h2>}>
 <Home/>
    </Suspense>
    </>
    );
}

export default LazyLoading;