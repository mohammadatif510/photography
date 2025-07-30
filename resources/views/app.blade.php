<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Photography App</title>
    <link rel="icon" href="{{ asset('images/main-image.webp') }}">

   
    @routes
    @viteReactRefresh
    @vite('resources/js/app.jsx')
    @inertiaHead
</head>

<body class="bg-secondary text-white">
    @inertia
</body>

</html>
