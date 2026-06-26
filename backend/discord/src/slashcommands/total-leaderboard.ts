import {
	ApplicationIntegrationType,
	ChatInputCommandInteraction,
	EmbedBuilder,
	InteractionContextType,
	SlashCommandBuilder,
} from "discord.js";
import { getRankings } from "../api/getRankings";
import { setDefaults } from "../shared/embed";

export default {
	data: new SlashCommandBuilder()
		.setName("total-leaderboard")
		.setDescription("Display current total PP leaderboard")
		.setIntegrationTypes([
			ApplicationIntegrationType.UserInstall,
			ApplicationIntegrationType.GuildInstall,
		])
		.setContexts([
			InteractionContextType.Guild,
			InteractionContextType.BotDM,
			InteractionContextType.PrivateChannel,
		]),

	async execute(interaction: ChatInputCommandInteraction) {
		const rankings = await getRankings("tpp", 1);

		const embed = setDefaults(new EmbedBuilder(), interaction.commandName);
		embed
			.setAuthor({
				name: "Total PP Leaderboard",
				url: "https://elimin.net/rankings",
			})
			.addFields({
				name: "\u200B",
				value: rankings
					.map(
						(player, idx) =>
							`\`#${idx + 1}\` \`${player.value} | ${player.score} tpp\``,
					)
					.join("\n"),
			});

		await interaction.reply({ embeds: [embed] });
	},
};
