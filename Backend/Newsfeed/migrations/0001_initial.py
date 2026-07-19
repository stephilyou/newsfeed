# Generated migration for newsfeed_app

from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Post",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=500)),
                ("content", models.TextField()),
                ("author", models.CharField(max_length=500)),
                ("createdAt", models.CharField(max_length=50)),
                ("liked", models.BooleanField(default=False)),
            ],
            options={
                "db_table": "posts",
                "ordering": ["-createdAt"],
            },
        ),
        migrations.CreateModel(
            name="Like",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("sessionID", models.CharField(max_length=500)),
                ("post", models.ForeignKey(db_column="postID", on_delete=django.db.models.deletion.CASCADE, related_name="likes", to="newsfeed_app.post")),
            ],
            options={
                "db_table": "likes",
            },
        ),
        migrations.AddConstraint(
            model_name="like",
            constraint=models.UniqueConstraint(fields=("post", "sessionID"), name="unique_post_per_session"),
        ),
    ]
