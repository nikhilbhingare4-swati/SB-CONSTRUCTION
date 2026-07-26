$(function () {

    $("#contactForm input, #contactForm textarea").jqBootstrapValidation({
        preventSubmit: true,
        submitError: function ($form, event, errors) {
        },
        submitSuccess: function ($form, event) {
            event.preventDefault();
            var name = $("input#name").val();
            var email = $("input#email").val();
            var subject = $("input#subject").val();
            var message = $("textarea#message").val();
            var accessKey = $("input[name='access_key']").val();

            $this = $("#sendMessageButton");
            $this.prop("disabled", true);

            function showSuccess(text) {
                $('#success').html("<div class='alert alert-success'>" +
                    "<button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;</button>" +
                    "<strong>" + text + "</strong></div>");
                $('#contactForm').trigger("reset");
                $this.prop("disabled", false);
            }

            function showError(text) {
                $('#success').html("<div class='alert alert-danger'>" +
                    "<button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;</button>" +
                    "<strong>" + text + "</strong></div>");
                $this.prop("disabled", false);
            }

            function fallbackToMailto() {
                // Works on ANY static host with zero setup. Opens the visitor's
                // email app with the enquiry pre-filled; they still click Send.
                var mailSubject = encodeURIComponent(subject || ("Website Enquiry from " + name));
                var mailBody = encodeURIComponent(
                    "Name: " + name + "\n" +
                    "Email: " + email + "\n\n" +
                    "Message:\n" + message
                );
                window.location.href = "mailto:shreebhavanishankaralliancepri@gmail.com?subject=" + mailSubject + "&body=" + mailBody;
                showSuccess("Your email app should now be open with your message pre-filled — just hit send.");
            }

            // If a real Web3Forms access key has been set on the hidden field in
            // contact.html, submit silently straight to the inbox (no popup).
            // Until then, fall back to mailto so the form still works out of the box.
            if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY_HERE") {
                fallbackToMailto();
                return;
            }

            fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: accessKey,
                    name: name,
                    email: email,
                    subject: subject,
                    message: message,
                    from_name: $("input[name='from_name']").val() || undefined
                })
            })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                if (data.success) {
                    showSuccess("Your message has been sent. We'll get back to you shortly.");
                } else {
                    fallbackToMailto();
                }
            })
            .catch(function () {
                fallbackToMailto();
            });
        },
        filter: function () {
            return $(this).is(":visible");
        },
    });

    $("a[data-toggle=\"tab\"]").click(function (e) {
        e.preventDefault();
        $(this).tab("show");
    });
});

$('#name').focus(function () {
    $('#success').html('');
});
