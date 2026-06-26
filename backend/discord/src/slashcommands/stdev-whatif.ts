import {
	ApplicationIntegrationType,
	ChatInputCommandInteraction,
	EmbedBuilder,
	InteractionContextType,
	SlashCommandBuilder,
} from "discord.js";
import { setDefaults } from "../shared/embed";

export default {
	data: new SlashCommandBuilder()
		.setName("stdev-whatif")
		.setDescription(
			"Calculate how much standard deviated PP you would have if you had x amount in each gamemode",
		)
		.setIntegrationTypes([
			ApplicationIntegrationType.UserInstall,
			ApplicationIntegrationType.GuildInstall,
		])
		.setContexts([
			InteractionContextType.Guild,
			InteractionContextType.BotDM,
			InteractionContextType.PrivateChannel,
		])
		.addIntegerOption((option) =>
			option
				.setName("osu")
				.setDescription("Amount of pp in standard")
				.setRequired(false),
		)
		.addIntegerOption((option) =>
			option
				.setName("taiko")
				.setDescription("Amount of pp in taiko")
				.setRequired(false),
		)
		.addIntegerOption((option) =>
			option
				.setName("fruits")
				.setDescription("Amount of pp in catch the beat")
				.setRequired(false),
		)
		.addIntegerOption((option) =>
			option
				.setName("mania")
				.setDescription("Amount of pp in mania")
				.setRequired(false),
		),

	async execute(interaction: ChatInputCommandInteraction) {
		const embed = setDefaults(new EmbedBuilder(), interaction.commandName);

		embed.setTitle("Standard Deviated PP Calculation").addFields(
			{
				name: "Modes",
				value: `
						<:osu:1507987966759276584> Standard:
						<:taiko:1507987964641415178> Taiko:
						<:catch:1507987968596639815> Catch:
						<:mania:1507987965308047401> Mania:
					`,
				inline: true,
			},
			{
				name: "\u200B",
				value: `${1} pp\n${2} pp\n${3} pp\n${4} pp`,
				inline: true,
			},
			{
				name: "\u200B",
				value: `Would result in **${100000000000000000000000000}pp** standard deviated`,
				inline: false,
			},
		);
		await interaction.reply({ embeds: [embed] });
	},
};
