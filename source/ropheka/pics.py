from PIL import Image,ImageFilter
i=Image.open('/tmp/scene.png').convert('RGB');o='public/'
b=i.filter(ImageFilter.GaussianBlur(17));c=(500,0,1500,1375)
i.save(o+'street.webp',quality=82,method=6);i.crop(c).resize((800,1100),Image.LANCZOS).save(o+'street-m.webp',quality=82,method=6)
b.resize((500,344)).save(o+'blur.webp',quality=70);b.crop(c).resize((250,344)).save(o+'blur-m.webp',quality=70)
i.crop((560,480,1560,1230)).resize((800,600),Image.LANCZOS).save(o+'view.webp',quality=82,method=6)
