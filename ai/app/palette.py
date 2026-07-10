BASE_COLORS = [
  ("Emerald Green", "#046307"), ("Royal Blue", "#4169e1"), ("Burgundy", "#800020"),
  ("Navy Blue", "#000080"), ("Teal", "#008080"), ("Ivory", "#fffff0"),
  ("Charcoal", "#36454f"), ("Mustard", "#ffdb58"), ("Plum", "#673147"),
  ("Forest Green", "#228b22"), ("Coral", "#ff7f50"), ("Black", "#000000"),
  ("White", "#ffffff"), ("Olive", "#808000"), ("Rose Pink", "#ff66cc"),
  ("Lavender", "#b57edc"), ("Maroon", "#800000"), ("Copper", "#b87333"),
  ("Sky Blue", "#87ceeb"), ("Chocolate", "#7b3f00")
]

def hex_to_rgb(hex_value):
    hex_value = hex_value.lstrip("#")
    return tuple(int(hex_value[i:i + 2], 16) for i in (0, 2, 4))

def expanded_palette():
    palette = []
    for name, hex_value in BASE_COLORS:
        r, g, b = hex_to_rgb(hex_value)
        for idx, factor in enumerate((0.55, 0.7, 0.85, 1.0, 1.15, 1.3, 1.45, 1.6, 1.75, 1.9)):
            nr = max(0, min(255, int(r * factor + (255 * max(0, factor - 1) * 0.18))))
            ng = max(0, min(255, int(g * factor + (255 * max(0, factor - 1) * 0.18))))
            nb = max(0, min(255, int(b * factor + (255 * max(0, factor - 1) * 0.18))))
            palette.append({
                "name": name if idx == 3 else f"{name} {idx + 1}",
                "hex": f"#{nr:02x}{ng:02x}{nb:02x}",
                "rgb": (nr, ng, nb)
            })
    return palette
