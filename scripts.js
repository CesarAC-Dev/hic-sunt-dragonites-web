function nuevaConexion()
{
    var xmlhttp=false;
    try {
        xmlhttp = new ActiveXObject("Msxml2.XMLHTTP");
    }
    catch (e)
    {
        try {
            xmlhttp = new ActiveXObject("Microsoft.XMLHTTP");
        }
        catch (E)
        {
            xmlhttp = false;
        }
    }
 
    if (!xmlhttp && typeof XMLHttpRequest!='undefined')
    {
        xmlhttp = new XMLHttpRequest();
    }
    return xmlhttp;
}
 
function Cargar(url, capa)
{
    var contenido = document.getElementById(capa);
    var conexion = nuevaConexion();
    conexion.open("GET", url, true);
    conexion.onreadystatechange=function()
    {
        if((conexion.readyState == 4) && (conexion.status == 200))
        {
            contenido.innerHTML = conexion.responseText;
            invokeScript(document.getElementById(capa));
        }
    }
    conexion.send(null);                              
}