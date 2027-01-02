# X-Ray

An add-on for RealFin on Android TV. Who's that actor? Press X-Ray in the player, and it shows who is in the scene, with their photo and their part.

<p>
  <img src="pictures/scene.jpg" width="49%" alt="X-Ray shows the two actors in this scene">
  <img src="pictures/rflix.jpg" width="49%" alt="The same scene with the RFlix skin: the actors are there as soon as you pause">
</p>

- It looks at the picture on your screen, so you see who is in this scene and not only who is in the film.
- Choose somebody to see everything they're in on your server.
- **Anime:** you see the characters, and who speaks them.
- **True stories:** the real people are next to the actors who play them.
- When it isn't sure, the face gets a "?". Open it and compare the face with the photos yourself.
- Wrong person? Hold OK on the card and tell it that's not them.
- In English, French, German, Hindi, Italian, Portuguese and Spanish.

## Install

1. In RealFin, open Settings > Add-ons > Get More Add-ons > Add from a Link.
2. Type `iamSlokker/xray`.
3. Turn X-Ray on and allow what it asks for.
4. Pause a film and press X-Ray in the player.

With the [RFlix](https://github.com/iamSlokker/RFlix) skin you only have to pause.

Updates arrive by themselves.

> [!NOTE]
> **It says "I got no picture"?**
> - Pause again a little later. Sometimes the picture only takes too long.
> - If your videos come through Cloudflare, for example from your own AIOStreams, open your domain there and turn off **HTTP/2 to Origin** (Speed > Settings > Protocol Optimization). With it on, your server can stop answering for about two minutes after the first pause, and X-Ray gets no picture.

## Good to know

- **What leaves your TV:** when you press X-Ray, or pause with RFlix, a few small pictures from around that moment go to the X-Ray server, together with which film or episode it is and the time in it. The server looks at the pictures and throws them away. It doesn't note who asked.
- The names it finds go on a shared list, without pictures. Whoever pauses there next sees them at once.
- **Get Ready Early** in the settings is off. If you turn it on, the server also hears which video you start, and the first answer comes sooner.
- It doesn't find everybody, and a name can be wrong. It needs a face it can see and a photo of the actor.
- The first pause in an anime nobody has watched yet can take up to a minute.

## Your own server

X-Ray comes with a server, so there's nothing to set up. That one is only for RealFin.

You can also run one yourself: [xraydb](https://github.com/xraydb/xraydb). Then type its address into Settings > Add-ons > X-Ray > Your Own X-Ray Server, such as `https://xray.example.com`. If your server has a key, it goes behind that: `https://xray.example.com/api/your-key`. From then on only your server is asked, and nothing goes to ours.

The address has to work from the internet. One that only works at home, such as `http://192.168.1.20:8791`, doesn't work here.

## Where it all comes from

Cast and photos: TMDB, [TVmaze](https://www.tvmaze.com), Wikidata and Wikimedia Commons. Anime characters: [AniList](https://anilist.co). Life stories: Wikipedia.

This product uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.

The pictures on this page show *Tears of Steel*, (CC) Blender Foundation, [mango.blender.org](https://mango.blender.org), under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

X-Ray is a fan project. It isn't connected to Amazon or its feature of the same name.
