Imports System.Web.Services
Imports System.Web.Services.Protocols
Imports System.ComponentModel
Imports System.Net.Mail
Imports System.Net
Imports System.IO
Imports System.Configuration

' Para permitir que se llame a este servicio web desde un script, usando ASP.NET AJAX, quite la marca de comentario de la línea siguiente.
' <System.Web.Script.Services.ScriptService()> _
<System.Web.Services.WebService(Namespace:="http://tempuri.org/")>
<System.Web.Services.WebServiceBinding(ConformsTo:=WsiProfiles.BasicProfile1_1)>
<ToolboxItem(False)>
Public Class EnviarCaptacion
    Inherits System.Web.Services.WebService

    <WebMethod>
    Public Function enviarPDFCorreoSimple() As Boolean
        Try
            Dim rutaArchivo As String = ""

            If HttpContext.Current.Request.Files.Count > 0 Then
                Dim archivo = HttpContext.Current.Request.Files("archivo")
                Dim nombre = Path.GetFileName(archivo.FileName)
                Dim ruta = HttpContext.Current.Server.MapPath("~/Adjuntos/" & nombre)
                archivo.SaveAs(ruta)
                rutaArchivo = ruta
            Else
                Throw New ArgumentException("No s'ha rebut cap fitxer.")
            End If

            Dim destinatari As String = "lmoreno@sidear.net"
            Dim assumpte As String = "Document adjunt"
            Dim cos As String = "<p>Adjunt trobaràs el document sol·licitat.</p>"

            enviarMail(destinatari, assumpte, cos, "", rutaArchivo)

            Return True
        Catch ex As Exception
            Throw New ArgumentException("Error al enviar el correu: " & ex.ToString)
        End Try
    End Function

    Private Function enviarMail(recipients As String, subject As String, body As String, CC As String, Optional fileName As String = Nothing) As Boolean
        Dim mail As New MailMessage()
        Dim smtp As New SmtpClient()

        Try
            smtp.Credentials = New NetworkCredential(
                ConfigurationManager.AppSettings("smtpCorreo"),
                ConfigurationManager.AppSettings("smtpPass")
            )
            smtp.Host = ConfigurationManager.AppSettings("smtpHost")
            smtp.Port = Integer.Parse(ConfigurationManager.AppSettings("smtpPuerto"))
            smtp.EnableSsl = True
            mail.From = New MailAddress(ConfigurationManager.AppSettings("smtpCorreo"), "Captación cliente")

            mail.Subject = subject
            mail.Body = body
            mail.IsBodyHtml = True
            mail.To.Add(recipients)

            If Not String.IsNullOrEmpty(fileName) Then
                Dim adjunt = New Attachment(fileName)
                adjunt.Name = Path.GetFileName(fileName)
                mail.Attachments.Add(adjunt)
            End If

            smtp.Send(mail)
            smtp.Dispose()
            mail.Dispose()

            Return True
        Catch ex As Exception
            Throw New ArgumentException("Error al enviar el correu: " & ex.ToString)
        End Try
    End Function
End Class