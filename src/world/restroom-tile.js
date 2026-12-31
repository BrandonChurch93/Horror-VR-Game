// The rest_plaster mesh also contains the sink bowls, backsplash, door
// casings and ceiling. Only the four flat, inward faces get a tile UV.
// Keep the scanned surface, lamp bake and shadow receivers in place.
export function restroomTile(material) {
  material.customProgramCacheKey = () => 'rest-glazed-wall';
  material.onBeforeCompile = shader => {
    const varying = 'varying vec3 vCeramic;\n';
    shader.vertexShader = varying + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec2 side = position.xz - vec2(37., 37.5);
      vec2 inset = abs(abs(side) - vec2(2.85, 2.35));
      bool endWall = abs(normal.x) > .999 && inset.x < .0005;
      bool longWall = abs(normal.z) > .999 && inset.y < .0005;
      vCeramic = vec3(endWall ? side.y : side.x, position.y - .34,
                      endWall || longWall ? 1. : 0.);`);
    shader.fragmentShader = varying + shader.fragmentShader
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        // Staggered 300 x 150 mm field with a dark dado and one course
        // of lozenges at the top. Filter grout at the scale of each eye.
        vec2 cm = vCeramic.xy;
        vec2 footprint = clamp(fwidth(cm) * .55, vec2(.0002), vec2(.028));
        float ceramic = 0.;
        if (vCeramic.z > .99 && cm.y >= 0. && cm.y < 1.65) {
          vec2 pitch = vec2(.30, .15);
          vec2 grid = cm / pitch;
          grid.x += .5 * mod(floor(grid.y), 2.);
          vec2 cell = floor(grid);
          vec2 face = (fract(grid) - .5) * pitch;
          vec2 edge = pitch * .5 - abs(face);
          vec2 joint = smoothstep(.0035 - footprint, .0035 + footprint, edge);
          float field = joint.x * joint.y;

          vec3 seed = fract(vec3(cell.xyx + vec3(37., 12., 3.)) * vec3(.1031, .1030, .0973));
          seed += dot(seed, seed.yzx + 33.33);
          float age = fract((seed.x + seed.y) * seed.z);
          float wash = .91;
          #ifdef USE_MAP
            // Old seepage runs across separate tiles and into their joints.
            wash = texture2D(map, cm * vec2(1.35, .19)).g;
          #endif
          float damp = smoothstep(.0, .65, cm.y + wash * .28);
          float chip = (1. - smoothstep(.006,.024,min(edge.x,edge.y)))
                     * (1. - smoothstep(.0,.24,wash + .15 * age));
          vec3 tint = mix(vec3(.38,.62,.60), vec3(.72,.86,.78), age);
          if (cell.y == 0.) tint *= vec3(.30,.48,.47);
          if (cell.y == 10.) {
            float d = abs(face.x) + abs(face.y);
            float aa = footprint.x + footprint.y;
            float diamond = 1. - smoothstep(.055-aa, .055+aa, d);
            float core = 1. - smoothstep(.030-aa, .030+aa, d);
            tint = mix(vec3(.072,.235,.225), vec3(.73,.77,.57), diamond);
            tint = mix(tint, vec3(.46,.23,.074), core);
          }
          float roll = 1. - smoothstep(.003, .014 + footprint.y, edge.y);
          tint *= (.69 + .31 * damp) * (.78 + .58 * wash) * (1. - .34 * sign(face.y) * roll);
          ceramic = field * (1. - chip);
          diffuseColor.rgb *= mix(vec3(.065,.098,.086), tint, ceramic);
        }`)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor *= 1. - .50 * ceramic;`)
      .replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * (.014 * ceramic);`);
  };
}
