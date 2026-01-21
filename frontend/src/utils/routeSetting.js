export const routeSetting = (field, navigate) => {
    return () => {
        navigate(`/${field}`);
        console.log('route set');
    }
}