<%EnableSessionState=False
host = Request.ServerVariables("HTTP_HOST")

if host = "sudominio.es" or host = "www.sudominio.es" then
response.redirect("https://www.sudominio.es/")

else
response.redirect("https://www.sudominio.es/error.htm")

end if
%>