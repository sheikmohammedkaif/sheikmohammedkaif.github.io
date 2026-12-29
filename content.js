// ALL THE TEXT AND MEDIA OF THE SITE IS HERE. Edit, save, commit.
// Files go in the media folder. Write only the file name.
//
// Each project is one group with one or more pieces:
//   size:   'big' or 'small' box in "Selected work"
//   look:   'gold' makes the box stand out (use it for the Unity tools)
//   loop:   what plays on the box, one after another. Leave it out and it plays every piece's clip
//   reel:   one edited video of everything in the group. It plays in the section and at the top of the page
//   marks:  where each part of that video starts, [seconds, 'name']. The side buttons jump between them
//   pieces: each piece has its own full page
//     clip:  a 3 second clip. Every clip in the group plays in turn on the home page and at the top of the group page
//     views: other versions of the same thing, ['file', 'name']. The side buttons step through them
//     main:  the full clip or picture of this piece. A clip needs a .jpg with the same name
//     boxes: ['text', title, [paragraphs], [tools]]
//            ['photos', title, [files]]   photos that revolve
//            ['photo', title, file]       one picture
//            ['play', title]              the dissolve slider
//     did:   one line on what you did yourself (optional)
window.SITE = {
  name: ['Sheik', 'Mohammed Kaif'],
  role: 'Technical artist',
  about: 'I make shaders and real-time VFX for games in Unity and Unreal Engine. I spent six months at *Scopely* as a tech art intern, working on LiveOps and in-game content.',
  skills: [
    ['Engines', ['Unity 6', 'URP', 'Unreal Engine 5']],
    ['Tech art', ['Shader Graph', 'HLSL', 'Real-time VFX', 'Lighting', 'Asset optimization']],
    ['Art', ['Maya', 'Photoshop', '2D sprite animation']]],
  goal: 'Open to junior and intern technical artist roles',
  email: 'sheikmohammedkaif517@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sheik-mohammed-kaif-0aa914386/',
  github: 'https://github.com/sheikmohammedkaif',
  resume: '',   // put resume.pdf next to this file and write 'resume.pdf' here. The button appears by itself
  reel: '',     // same for the reel: a YouTube link or 'media/reel.mp4'

  work: [
    { id: 'vfx', name: 'Particle VFX', size: 'big', tools: ['Unity', 'Particle System', 'Shader Graph'],
      text: 'Stylised spell effects, timed from the first spark to the last piece of debris.', reel: 'reel-vfx.mp4', marks: [[0, 'Ember Burst'], [3, 'Frost Burst']],
      pieces: [
        { id: 'ember-burst', name: 'Ember Burst', clip: 'c-ember.mp4', main: 'c-ember.mp4', line: 'A stylised explosion that burns away like paper.',
          boxes: [
            ['text', 'Thought process', ['Three flat bands of colour, hard shapes and very fast timing.', 'The fire does not fade out. It gets eaten away from the thin parts first.'], ['Unity 6.3, URP', 'Particle System']],
            ['photos', 'Frame by frame', ['ember-3.jpg', 'ember-4.jpg', 'ember-5.jpg', 'ember-6.jpg', 'ember-1.jpg', 'ember-2.jpg']],
            ['photos', 'Shader Graph', ['ember-g1.jpg', 'ember-g2.jpg', 'ember-g3.jpg']],
            ['photo', 'Hierarchy', 'ember-prefab.jpg']] },
        { id: 'frost-burst', name: 'Frost Burst', clip: 'c-frost.mp4', main: 'c-frost.mp4', line: 'Cold gathers, giant crystals burst out, then shatter.',
          boxes: [
            ['text', 'Thought process', ['The build-up shakes, then everything stops for 0.13 seconds. That small silence makes the ice hit harder.', 'The crystals do not fade. They break.'], ['Unity 6.3, URP', 'Particle System']],
            ['photos', 'Frame by frame', ['frost-5.jpg', 'frost-6.jpg', 'frost-7.jpg', 'frost-8.jpg', 'frost-1.jpg', 'frost-4.jpg']],
            ['photos', 'Shader Graph', ['frost-g1.jpg', 'frost-g2.jpg', 'frost-g3.jpg']],
            ['photo', 'Hierarchy', 'frost-prefab.jpg']] }
      ] },

    { id: 'shaders', name: 'Shaders', size: 'big', tools: ['Unity', 'Shader Graph', 'URP'],
      text: 'Dissolve, liquid, jello, hologram and glow, all made in Shader Graph.', reel: 'reel-shaders.mp4',
      marks: [[0, 'Dissolve'], [3, 'Liquid'], [6, 'Jello'], [9, 'Hologram'], [12, 'Dissolve'], [15, 'Liquid'], [18, 'Jello'], [21, 'Glow']],
      pieces: [
        { id: 'dissolve', name: 'Dissolve', clip: 'c-dissolve.mp4', main: 'dissolve.mp4', views: [['dissolve.mp4', 'Oni mask'], ['v-sword.mp4', 'Sword'], ['v-dagger.mp4', 'Dagger']], line: 'An object that burns away along a noise pattern, then comes back.',
          boxes: [
            ['text', 'Thought process', ['The burning edge comes from the same noise as the cut, so it always follows the hole.', 'Colour, edge width and noise size can be changed on each object.'], ['Unity 6, URP', 'Shader Graph']],
            ['play', 'Try it'],
            ['photos', 'Shader Graph', ['dissolve-graph.jpg', 'dissolve-g1.jpg', 'dissolve-g2.jpg', 'dissolve-g3.jpg']],
            ['photos', 'In the editor', ['dissolve-colours.mp4', 'dissolve-sword.jpg', 'dissolve-dagger.jpg']]] },
        { id: 'liquid', name: 'Liquid', clip: 'c-liquid.mp4', main: 'liquid.mp4', views: [['v-milk.mp4', 'Milk'], ['liquid.mp4', 'Potion'], ['v-three.mp4', 'All three']], line: 'Liquid that sloshes in a bottle, with no simulation.',
          boxes: [
            ['text', 'Thought process', ['The shader cuts the mesh at a fill height and tilts that cut when the bottle moves.', 'The inside gets one flat colour, so it reads as a solid surface.'], ['Unity 6, URP', 'Shader Graph']],
            ['photos', 'Shader Graph', ['liquid-graph.jpg', 'liquid-g1.jpg', 'liquid-g2.jpg', 'liquid-g3.jpg', 'liquid-g4.jpg']],
            ['photo', 'In the scene', 'liquid-both.jpg']] },
        { id: 'jello', name: 'Jello', clip: 'c-jello.mp4', main: 'jello.mp4', views: [['jello.mp4', 'Cherry jelly'], ['v-bear.mp4', 'Gummy bear'], ['v-mango.mp4', 'Mango'], ['v-sweet.mp4', 'Sweet']], line: 'A jelly wobble with no physics and no bones.',
          boxes: [
            ['text', 'Thought process', ['A wave travels up the mesh and pushes every point in and out.', 'It starts strong on a hit, then dies down.'], ['Unity 6, URP', 'Shader Graph']],
            ['photos', 'Shader Graph', ['jello-graph.jpg', 'jello-g1.jpg', 'jello-g2.jpg', 'jello-g3.jpg']],
            ['photo', 'In the scene', 'jello-three.jpg']] },
        { id: 'hologram', name: 'Hologram', clip: 'c-hologram.mp4', main: 'hologram.mp4', views: [['hologram.mp4', 'Statue'], ['v-runner.mp4', 'Runner']], line: 'A sci-fi hologram that works on any model.',
          boxes: [
            ['text', 'Thought process', ['Scan lines scroll up the body, a glowing rim keeps the shape readable, and the light flickers at random.', 'The lines are placed by screen position, so one shader fits every mesh.'], ['Unity 6, URP', 'Shader Graph']],
            ['photos', 'Shader Graph', ['hologram-graph.jpg', 'hologram-g1.jpg', 'hologram-g2.jpg', 'hologram-g3.jpg']],
            ['photos', 'Other angles', ['hologram-runner.jpg', 'hologram-statue.jpg', 'hologram-back.jpg']]] },
        { id: 'glow', name: 'Glow', clip: 'c-glow.mp4', main: 'c-glow.mp4', line: 'A pulsing rim light, for a pickup or a rare item.',
          boxes: [
            ['text', 'Thought process', ['The rim is bright where the surface turns away from the camera, so the shape always reads.', 'The pulse never fully switches off, and the texture underneath keeps its detail.'], ['Unity 6, URP', 'Shader Graph']],
            ['photos', 'Shader Graph', ['glow-graph.jpg', 'glow-g1.jpg', 'glow-g2.jpg']]] }
      ] },

    { id: 'wild', name: 'The Wild', size: 'big', tools: ['Unity', '2D animation', 'Parallax'],
      text: 'A 2D adventure set in the mountains. I designed the world and built the level, with parallax layers for depth.', reel: 'reel-wild.mp4', marks: [[0, 'The mountains'], [3.5, 'Combat'], [6.5, 'Camp'], [9.5, 'Double jump']],
      loop: ['wild.jpg', 'wild-combat.jpg', 'wild-camp.jpg', 'wild-jump.jpg'],
      pieces: [
        { id: 'the-wild', name: 'The Wild', main: 'reel-wild.mp4', line: 'A 2D adventure set in the mountains.',
          boxes: [
            ['text', 'Thought process', ['A hero leaves home to find out why the water has gone bad.', 'I designed the world and built the level, with parallax layers for depth.'], ['Unity', '2D animation']],
            ['photos', 'Screenshots', ['wild-combat.jpg', 'wild-camp.jpg', 'wild-jump.jpg', 'wild-hill.jpg']]] }
      ] },

    { id: 'island', name: 'Cinematic Island', size: 'big', tools: ['Unreal Engine', 'Level design', 'Lighting'],
      text: 'A quiet island at sunset. A rock arch, a docked ship and a lighthouse pull you through the space.',
      marks: [[0, 'Sunset'], [3.8, 'Beach'], [7.8, 'Cliff'], [12.6, 'Rock arch'], [16.8, 'Hill'], [20.2, 'Ship'], [25, 'Lighthouse']],
      loop: ['t-island-1.mp4', 't-island-2.mp4', 't-island-3.mp4', 't-island-4.mp4', 't-island-5.mp4'],
      pieces: [
        { id: 'cinematic-island', name: 'Cinematic Island', main: 'island.mp4', line: 'A quiet island at sunset, filmed in Unreal Engine.',
          boxes: [
            ['text', 'Thought process', ['The arch frames the ship and the beach, and the lighthouse stays in view from most of the shore.', 'A very low sun gives the long shadows.'], ['Unreal Engine 5.6', 'Nanite, Sequencer', 'Megascans and marketplace assets']],
            ['photos', 'In the engine', ['island-1.jpg', 'island-2.jpg', 'island-3.jpg', 'island-4.jpg', 'island-5.jpg']]] }
      ] },

    // UNITY TOOLS: remove the two slashes on the lines below when the first tool is ready
    // { id: 'tools', name: 'Unity tools', size: 'big', look: 'gold', tools: ['Unity', 'C#'],
    //   text: 'Editor tools that save time.', loop: ['tool-1.mp4'],
    //   pieces: [{ id: 'tool-1', name: 'Tool name', main: 'tool-1.mp4', line: 'What it saves you from.', boxes: [['text', 'Thought process', ['...'], ['Unity']]] }] },

    { id: 'flappy', name: 'Flappy Bischoff', size: 'small', tools: ['Unity', '2D'],
      text: 'My first Unity game.', marks: [[0, 'Menu'], [20.5, 'Night city'], [30, 'Desert'], [38, 'Christmas']], loop: ['t-flappy-night.mp4', 't-flappy-arabian.mp4', 't-flappy-christmas.mp4'], cover: 'flappy.jpg',
      pieces: [
        { id: 'flappy-bischoff', name: 'Flappy Bischoff', main: 'flappy.mp4', line: 'My first Unity game. A ginger cat flies through three worlds.',
          boxes: [
            ['text', 'Thought process', ['The cat gets a new outfit, new pipes and a new place to fly through in every level.'], ['Unity 6, 2D']],
            ['photos', 'Levels', ['flappy-night.jpg', 'flappy-arabian.jpg', 'flappy-christmas.jpg']]] }
      ] },
    { id: 'construct', name: 'Construct games', size: 'small', tools: ['Construct 3'],
      text: 'Small 2D games.', loop: ['t-chain-1.mp4', 't-chain-2.mp4'], cover: 'chain-title.jpg',
      pieces: [
        { id: 'chain-break', name: 'Chain Break', main: 'chain.mp4', line: 'A pixel-art dungeon escape.',
          boxes: [['text', 'Thought process', ['Sword fights, levers and traps. You start at the bottom of the dungeon and climb out.'], ['Construct 3']], ['photo', 'Title art', 'chain-title.jpg']] }
      ] },
    { id: 'models', name: '3D models', size: 'small', tools: ['Maya'],
      text: 'Props made in Maya.', loop: ['model-tank.jpg', 'model-ship.jpg'],
      pieces: [
        { id: '3d-models', name: '3D models', main: 'model-tank.jpg', line: 'Props made in Maya.',
          boxes: [['photos', 'Models', ['model-tank.jpg', 'model-ship.jpg']]] }
      ] }
  ]
};
